/*******************************************************************************
 * 프로그램명 : 인사급여>근태관리>일근태등록 
 * 파 일 명 : WHR314_CT.js 
 * 작 성 자 : 유은조
 *  작 성 일 :2018.10.23 
 * 수정이력 1. 2018.10.23 - 수정자 : 유은조 - 
 * 수정내역 :
 * 
 * 설 명 : 일근태등록하는 controller
 ******************************************************************************/
var WHR314_initLoad = false;
var WHR314_KmFTime = '';
var WHR314_KmTTime = '';
var WHR314_OuFTime = '';
var WHR314_OuTTime = '';
var WHR314_MaxDsCd = '0';

Ext.define('iPlusERP.controller.HR.WHR300.WHR314_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR314_CT',

	vSelect: null,

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control(
			{
				'WHR314_VW': {
					boxready: 'onBoxReady'
				},
				'WHR314_VW button': {
					click: this.onBtnClick
				},
				'WHR314_VW datefield': {
					change: this.onDatechange
				},
				'WHR314_VW grid': {
					edit: 'uLGridcellChange'
				},
				'WHR314_VW grid combobox': {
					change: 'uLGridComboSelect',
				},
				'WHR314_VW textfield': {
					specialkey: 'uLTextspecialkey'
				},
				'WHR314_VW combobox': {
					change: 'onComboChange',
				},
			}
		);
		WHR314_initLoad = false;

	},
	listen: {
		controller: {
			'*': {
				WHR314WindowSet: 'onSetWorkTime'
			}
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBoxReady()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onBoxReady: function () {
		var me = this;
		me.getView().down('#WHR314_VW_cboFactory').setValue(gFactoryCode);

		//마감일셋팅
		me.onFinishDay();
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onComboChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onComboChange: function (dv, newValue, oldValue, eOpts) {
		var me = this;

		switch (dv.itemId) {
			case 'WHR314_VW_cboFactory': {
				this.onSetHdGbn();
				break;
			}
			case 'WHR314_VW_cboJiGroup': {
				dv.getTrigger('clear')[(dv.getValue()) ? 'show' : 'hide']();
				break;
			}
			case 'WHR314_VW_cboPayType': {
				dv.getTrigger('clear')[(dv.getValue()) ? 'show' : 'hide']();
				break;
			}
			case 'WHR314_VW_cboWG': {
				dv.getTrigger('clear')[(dv.getValue()) ? 'show' : 'hide']();
				break;
			}
		}
	},

	onAfterRender: function () {
		var me = this;
		var store = me.getViewModel().getStore('cboStore_CHUL_GBN1');

		if (!store) return;

		store.on('load', function (store, records, success) {
			if (!success) return;

			if (WHR314_initLoad == false) {
				me.onHeaderSet();
			} else {
				me.onView();
			}
		});
	},

	uLTextspecialkey: function (obj, e, eOpts) {
		if (e.getKey() == e.ENTER && obj.config.xtype == 'textfield'
			&& (obj.itemId == 'tfDept'
				|| obj.itemId == 'tfEmployee'
			)
		) {
			this.onView();
		}
	},

	onchange: function (field, nValue, oValue) {
		var me = this;

		switch (field.itemId) {
			case 'tfDept': {
				var grid = me.getView().down('#grid_01');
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
			case 'tfEmployee': {
				var grid = me.getView().down('#grid_01');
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
		}
	},

	onSetHdGbn: function (isDateChange) {
		var me = this;

		var storeFunction = Ext.getStore('common.store_Function');
		if (!storeFunction) {
			storeFunction = Ext.create('iPlusERP.store.common.store_Function');
		}

		storeFunction.load({
			url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR315_03_LIST',
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				YYYYMMDD: Ext.util.Format.date(me.getView().down('#WHR314_VW_DUYMD').getValue(), 'Ymd'),
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						showToast('알림', '해당일자의 근태 달력이 미등록 되어있습니다!');

						me.getView().down('#WHR314_VW_cboHDGbn').setValue('');
						me.getView().down('#WHR314_VW_cboChul_01').setValue('');
						me.getView().down('#WHR314_VW_cboChul_02').setValue('');

						var store = me.getViewModel().getStore('store_01');
						store.removeAll();
						return;
					}

					var strHdGbn = records[0].get('HD_GBN');
					var strChulGBn1 = records[0].get('CHUL_GBN1');
					var strChulGBn2 = records[0].get('CHUL_GBN2');

					me.getView().down('#WHR314_VW_cboHDGbn').setValue(strHdGbn);
					me.getView().down('#WHR314_VW_cboChul_01').setValue(strChulGBn1);
					me.getView().down('#WHR314_VW_cboChul_02').setValue(strChulGBn2);

					if (isDateChange === true) {
						me.onView();
					} else {
						me.onHeaderSet();
					}

				}
			}
		})
	},

	onHeaderSet: function () {
		var me = this;

		var storeFunction = Ext.getStore('common.store_Function');
		if (!storeFunction) {
			storeFunction = Ext.create('iPlusERP.store.common.store_Function');
		}
		storeFunction.load({
			url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_01_HDSET',
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue()
			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length == 0) {
						return;
					}

					var vColumns = [];

					vColumns.push(
						{
							xtype: 'rownumberer',
							locked: true
						},
						{
							xtype: 'checkcolumn',
							headerCheckbox: true,
							dataIndex: 'SELECT_FLAG',
							text: replaceLocale('선택'),
							width: 50,
							sortable: false,
							menuDisabled: true,
							locked: true,
							listeners: {
								beforecheckchange: 'onbeforecheckchange',
								headercheckchange: 'onHeaderCheckChange',
							},
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('부서명'),
							width: 120,
							dataIndex: 'DEPARTMENT_NAME',
							locked: true

						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('사원번호'),
							width: 80,
							dataIndex: 'EMPLOYEE_NO',
							locked: true

						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('직위'),
							width: 100,
							dataIndex: 'LEVEL_NAME',
							locked: true

						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('사원성명'),
							width: 80,
							dataIndex: 'BASE_NAME',
							locked: true
						},
						{
							style: 'text-align:center;',
							menuDisabled: true,
							sortable: true,
							width: 80,
							dataIndex: 'WG_CODE',
							text: replaceLocale('근무조'),
							locked: true,
							editor: {
								xtype: 'combo',
								queryMode: 'local',
								displayField: 'WG_NAME',
								valueField: 'WG_CODE',
								allowBlank: false,
								editable: false,
								bind: {
									store: '{cboStore_WorkForce}'
								}
							},
							renderer: 'onRenderer_storeCombo_01',
							exportRenderer: true
						},
						{
							style: 'text-align:center;',
							menuDisabled: true,
							sortable: true,
							width: 100,
							locked: true,
							dataIndex: 'WG_ATTEND_GBN',
							text: '<font color="#FF006C">*</font> '
								+ replaceLocale('출근구분'),
							editor: {
								xtype: 'combo',
								queryMode: 'local',
								displayField: 'CODE_NAME_FULL',
								valueField: 'CODE_ID2',
								allowBlank: false,
								editable: false,
								bind: {
									store: '{cboStore_CHUL_GBN1}'
								}
							},
							renderer: 'onRenderer_storeCombo_02',
							exportRenderer: true
						},
						{
							text: replaceLocale('출퇴근시간정보'),
							sortable: false,
							menuDisabled: true,
							locked: true,
							columns: [
								{
									text: replaceLocale('출근'),
									sortable: true,
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 80,
									dataIndex: 'WG_PRDFROM',
									editor: {
										xtype: 'textfield',
										maxLength: 4,
										action: 'update'
									},
									renderer: 'onRenderer_TimeFormat1',
									exportRenderer: true

								},
								{
									text: replaceLocale('퇴근'),
									sortable: true,
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 80,
									dataIndex: 'WG_PRDTO',
									editor: {
										xtype: 'textfield',
										maxLength: 4,
										action: 'update'
									},
									renderer: 'onRenderer_TimeFormat2',
									exportRenderer: true
								},
								{
									text: replaceLocale('비고'),
									sortable: true,
									menuDisabled: true,
									width: 150,
									dataIndex: 'REMARK',
									editor: {
										xtype: 'textfield',
										maxLength: 1000,
										action: 'update'
									},
									exportRenderer: true
								}
							]
						}
					)

					for (var i = 1; i < records.length + 1; i++) {
						if (parseFloat(WHR314_MaxDsCd) < parseFloat(records[0 + i - 1].get('DS_CODE'))) {
							WHR314_MaxDsCd = records[0 + i - 1].get('DS_CODE');
						}
						vColumns.push(
							{
								xtype: 'numbercolumn',
								text: records[0 + i - 1].get('DS_NAME'),
								align: 'center',
								sortable: true,
								menuDisabled: true,
								width: 65,
								dataIndex: 'DS' + records[0 + i - 1].get('DS_CODE'),
								format: '00.0',
								editor: {
									xtype: 'numberfield',
									decimalPrecision: 1,
									selectOnFocus: true,
									hideTrigger: true,
									keyNavEnabled: false,
									mouseWheelEnabled: false
								},
								renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
									var newvalue;
									if (parseFloat(value) > 0) {
										newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
									} else {
										newvalue = value;
									}
									return newvalue;
								}
							}
						)
					}

					var grid = me.getView().down('#grid_01');

					grid.suspendLayouts();
					grid.reconfigure(null, vColumns);
					grid.resumeLayouts(true);

					me.onView();

					WHR314_initLoad = true;
				}
			}
		})
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetKtJStore(obj)
	 * 내용설명 : 주간조 근무시간설정 불러오기
	 *-------------------------------------------------------------------------*/
	onSetKtJStore: function () {

		var me = this;

		var strHdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();

		var store = me.getViewModel().getStore('store_KtJ');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				WG_CODE: '001',
				WG_HDGBN: strHdGbn
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetKtYStore(obj)
	 * 내용설명 : 야간조 근무시간설정 불러오기
	 *-------------------------------------------------------------------------*/
	onSetKtYStore: function () {

		var me = this;

		var strHdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();

		var store = me.getViewModel().getStore('store_KtY');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				WG_CODE: '002',
				WG_HDGBN: strHdGbn
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetKtYStore(obj)
	 * 내용설명 : 야간조 근무시간설정 불러오기
	 *-------------------------------------------------------------------------*/
	onSetKtY2Store: function () {

		var me = this;

		var strHdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();

		var store = me.getViewModel().getStore('store_KtY2');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				WG_CODE: '003',
				WG_HDGBN: strHdGbn
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetKtJHStore(obj)
	 * 내용설명 : 주간조 휴식시간설정 불러오기
	 *-------------------------------------------------------------------------*/
	onSetKtJHStore: function () {

		var me = this;

		var strHdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();

		var store = me.getViewModel().getStore('store_KtJH');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				WG_CODE: '001',
				WG_HDGBN: strHdGbn
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetKtYHStore(obj)
	 * 내용설명 : 야간조 휴식시간설정 불러오기
	 *-------------------------------------------------------------------------*/
	onSetKtYHStore: function () {

		var me = this;

		var strHdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();

		var store = me.getViewModel().getStore('store_KtYH');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				WG_CODE: '002',
				WG_HDGBN: strHdGbn
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetKtYHStore(obj)
	 * 내용설명 : 야간조 휴식시간설정 불러오기
	 *-------------------------------------------------------------------------*/
	onSetKtYH2Store: function () {

		var me = this;

		var strHdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();

		var store = me.getViewModel().getStore('store_KtYH2');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				WG_CODE: '003',
				WG_HDGBN: strHdGbn
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});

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
	 * 이벤트명 : onClearTrigger()
	 * 내용설명 : 초기화 함수
	 *-------------------------------------------------------------------------*/
	onClearTrigger: function (dv) {
		var me = this;
		var grid = dv.up('grid');

		switch (dv.itemId) {
			case 'WHR314_VW_cboJiGroup': {
				dv.setValue('');
				break;
			}
			case 'WHR314_VW_cboPayType': {
				dv.setValue('');
				break;
			}
			case 'WHR314_VW_cboWG': {
				dv.setValue('');
				break;
			}
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onbeforecheckchange(obj)
	 * 내용설명 :
	 *-------------------------------------------------------------------------*/
	onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
		var me = this;

		var grid = checkcolumn.view;
		var store = grid.getStore();
		var record = store.getAt(rowIndex);

		if (checkcolumn.dataIndex != 'SELECT_FLAG') {
			return false;
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onHeaderCheckChange(obj)
	 * 내용설명 :
	 *-------------------------------------------------------------------------*/
	onHeaderCheckChange: function (column, checked, e, eOpts) {
		var me = this;

		var grid = column.up('grid');
		var store = grid.getStore();

		store.each(function (record) {
			if (record.get('DONT_DELETE_FLAG')) {
				record.set('SELECT_FLAG', false);
			}
		});
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onDatechange()
	 * 내용설명 : 날짜체인지 기능함수
	 *-------------------------------------------------------------------------*/
	onDatechange: function (obj, newValue, oldValue, eOpts) {
		var me = this;

		if (obj.itemId == 'WHR314_VW_DUYMD') {
			me.onSetHdGbn(true);
		}

	},

	/*-------------------------------------------------------------------------
	 * 함수명 : uLGridComboChange()
	 * 내용설명 : Grid Combo 변경시 이벤트 발생감지
	 *-------------------------------------------------------------------------*/
	uLGridComboChange: function (dataIndex, newValue) {

		var me = this;

		if (dataIndex == 'WG_ATTEND_GBN') { //grid combo click	

			var nGrid01 = me.getView().down('#grid_01');
			var sel_model = nGrid01.getSelectionModel();
			var record = sel_model.getSelection()[0];
			var DefCol = nGrid01.columns.length;

			var strDsCode = '';
			var strRAbsenceFlag = '';
			var strGbnFlag1 = '';
			var strGbnFlag2 = '';

			var storeFunction = Ext.getStore('common.store_Function');
			storeFunction.load({
				url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_04_LIST',
				params: {
					FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
					WG_ATTEND_GBN: newValue,
				},
				callback: function (records, op, success) {
					if (success) {
						if (records.length == 0) {
							return;
						}
						strDsCode = records[0].get('DS_CODE');
						strRAbsenceFlag = records[0].get('R_ABSENCE');
						strGbnFlag1 = records[0].get('GBN_1');
						strGbnFlag2 = records[0].get('GBN_2');

						if (strDsCode != '') {
							record.set(strDsCode, 1);

							if (strRAbsenceFlag == '1') {
								record.set('WG_PRDFROM', '');
								record.set('WG_PRDTO', '');
								record.set('WG_PRDFROM2', '');
								record.set('WG_PRDTO2', '');
								record.set('DS09', 1);
							}
							if (strGbnFlag1 == '1') {

								record.set('DS01', 1);
							}
							if (strGbnFlag2 == '1') {
								record.set('DS16', 1);
							}
							record.set('IRU', 'IU');
						}
					}
				}
			})
		}

	},

	/*-------------------------------------------------------------------------
	 * 함수명 : uLGridCbomSelect()
	 * 내용설명 : Grid Combo 선택시 이벤트 발생감지
	 *-------------------------------------------------------------------------*/
	uLGridComboSelect: function (dv, newValue, oldValue, eOpts) {
		var me = this;

		if (dv.dataIndex == 'WG_ATTEND_GBN') { //grid combo click	

			//			if(oldValue == newValue){
			//				return;
			//			}

			var nGrid01 = me.getView().down('#grid_01');
			var sel_model = nGrid01.getSelectionModel();
			var record = sel_model.getSelection()[0];
			var hdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();
			var DefCol = 12;

			var strDsCode = '';
			var strRAbsenceFlag = '';
			var strGbnFlag1 = '';
			var strGbnFlag2 = '';

			if (newValue == '020') {
				if (record.get('YEAR_VACATION_CNT') >= 4) {
					showToast('알림', '년간 연중휴가를 4번 사용하여 선택할 수 없습니다.');
					return;
				}
			}

			for (var index = DefCol; index < nGrid01.columnManager.columns.length; ++index) {
				//		        if(nGrid01.headerCt.gridDataColumns[index].dataIndex == strDsCode){
				record.set(nGrid01.columnManager.columns[index].dataIndex, 0);
				//		        }
			}

			var storeFunction = Ext.getStore('common.store_Function');
			storeFunction.load({
				url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_04_LIST',
				params: {
					FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
					WG_ATTEND_GBN: newValue, //출근구분
				},
				callback: function (records, op, success) {
					if (success) {
						if (records.length > 0) {
							strDsCode = records[0].get('DS_CODE');         //근태구분코드
							strRAbsenceFlag = records[0].get('R_ABSENCE'); //결근일수
							strGbnFlag1 = records[0].get('GBN_1');         //근로일수
							strGbnFlag2 = records[0].get('GBN_2');         //출근일수

							if (strDsCode) {
								record.set(strDsCode, 1);
							}

							if (hdGbn != '001') {
								// 휴일
								record.set('DS05', strGbnFlag1 == '1' ? 1 : 0);
								record.set('DS01', 0);
								record.set('DS16', 0);
							} else {
								// 평일
								record.set('DS01', strGbnFlag1 == '1' ? 1 : 0);
								record.set('DS16', strGbnFlag2 == '1' ? 1 : 0);
							}

						} else {
							if (newValue == '004') {          // 반차
								record.set('DS07', 0.5);      // 연차일수
								record.set('DS01', 0.5);      // 근로일수
								record.set('DS02', 4);        // 기본시간
								record.set('DS16', 0.5);      // 출근일수
							} else {
								record.set('DS01', strGbnFlag1 == '1' ? 1 : 0);
							}
						}
						record.set('IRU', 'IU');
						record.set('SELECT_FLAG', '1');
						// }
					}
				}
			})
		}

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg()
	 * 내용설명 : 근무조별 근태설정 데이타 저장
	 *-------------------------------------------------------------------------*/
	onReg: function () {
		var me = this;
		var view = me.getView();

		var grid = view.down('#grid_01');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); // 수정여부 확인
		var removedRecords = store.getRemovedRecords(); // 삭제여부 확인

		var DUYMD = Ext.util.Format.date(view.down('#WHR314_VW_DUYMD').getValue(), 'Ymd');
		var FINISH_DAY = Ext.util.Format.date(view.down('#getFINISH_DAY').getValue(), 'Ymd');

		if (FINISH_DAY >= DUYMD) {
			showToast('알림', '마감일 이전 데이터는 변경할 수 없습니다.');
			return;
		}

		if (modifiedRecords.length === 0 && removedRecords.length === 0) {
			showToast('알림', '저장 할 내용이 없습니다.');
			return;
		}

		// 체크된 행만 추출
		var selected = store.queryBy(function (rec) {
			return rec.get('SELECT_FLAG') === true;
		});

		if (selected.length === 0) {
			showToast('알림', '대상을 선택하세요.');
			return;
		}

		var invalidRec = null;

		selected.each(function (rec) {

			if (!rec.dirty) {
				return;
			}

			var attend = rec.get('WG_ATTEND_GBN');

			if (Ext.isEmpty(attend) || attend === 'null') {
				invalidRec = rec;
				return false; // each 중단
			}
		});

		if (invalidRec) {
			showToast('알림', '출근구분은 필수 입력 항목입니다.');

			grid.getSelectionModel().select(invalidRec);
			grid.getView().focusRow(invalidRec);

			return;
		}


		view.setLoading('저장 중입니다');

		// for (var i = 0; i < modifiedRecords.length; i++) {
		// 	var rec = modifiedRecords[i];

		// 	if (rec.get('WG_PRDFROM') != '' || rec.get('WG_PRDTO') != '' || rec.get('WG_ATTEND_GBN') != '' || rec.get('IRU') != 'R') {

		// 		rec.set('DU_YMD', Ext.util.Format.date(view.down('#WHR314_VW_DUYMD').getValue(), 'Ymd'));
		// 		rec.set('WG_LTIME', 0);
		// 		rec.set('OPMAN_CODE', gUserId);
		// 		rec.set('IRU', 'IU');
		// 	}
		// }

		for (var i = modifiedRecords.length - 1; i >= 0; i--) {
			var rec = modifiedRecords[i];

			var isChecked = rec.get('SELECT_FLAG') === true;

			if (!isChecked) {
				rec.commit();   // 체크 안 된 건 전부 제외
				continue;
			}

			if (!rec.dirty) {
				rec.set('IRU', 'IU');
			}

			rec.set('DU_YMD', Ext.util.Format.date(view.down('#WHR314_VW_DUYMD').getValue(), 'Ymd'));
			rec.set('WG_LTIME', 0);
			rec.set('OPMAN_CODE', gUserId);
			rec.set('IRU', 'IU');
		}
		store.sync({
			params: {
				FACTORY_CODE: view.down('#WHR314_VW_cboFactory').getValue(),
				OPMAN_CODE: gUserId,
				MAX_DS_CODE: WHR314_MaxDsCd,
				IRU: 'IU'
			},
			success: function () {
				showToast('알림', '저장 하였습니다.');
			},
			callback: function () {
				view.setLoading(false);
				store.reload();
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
		var view = me.getView();

		var grid = view.down('#grid_01');
		var store = grid.getStore();
		var total = store.getCount();

		var DUYMD = Ext.util.Format.date(me.getView().down('#WHR314_VW_DUYMD').getValue(), 'Ymd');
		var FINISH_DAY = Ext.util.Format.date(me.getView().down('#getFINISH_DAY').getValue(), 'Ymd');

		if (FINISH_DAY >= DUYMD) {
			showToast('알림', '마감일 이전 데이터는 변경할 수 없습니다.');
			return;
		}

		// 체크된 행만 추출
		var selected = store.queryBy(function (rec) {
			return rec.get('SELECT_FLAG') === true;
		});

		if (selected.length === 0) {
			showToast('알림', '대상을 선택하세요.');
			return;
		}

		if (store) {
			Ext.MessageBox.show({
				title: '알림',
				msg: '근태내역을 삭제하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.WARNING,
				buttonText: {
					yes: '예(Y)',
					no: '아니요(N)'
				},
				fn: function (btn) {
					if (btn == 'yes') {
						var record = [];
						for (var i = 0; i < total; i++) {
							var rec = store.getAt(i);
							if (rec.get('IRU') != "I") {
								rec.set('OPMAN_CODE', gUserId);
								rec.set('IRU', 'D');
							}
							record.push(rec);
						}

						var modifiedRecords = store.getModifiedRecords(); // 수정여부 확인
						var removedRecords = store.getRemovedRecords(); // 삭제여부 확인

						if (modifiedRecords.length == 0 && removedRecords.length == 0) {
							showToast('알림', '삭제할 내용이 없습니다.');
							return;
						}
						view.setLoading('삭제 중입니다');
						store.sync({
							params: {
								FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
								OPMAN_CODE: gUserId,
								MAX_DS_CODE: WHR314_MaxDsCd,
								IRU: 'D'
							},
							success: function () {
								showToast('알림', '삭제 하였습니다.');
							},
							callback: function () {
								view.setLoading(false);
								store.reload();
							}
						});
					}
				}
			});
		}
	},
	onExcel: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var sDuymd = Ext.util.Format.date(me.getView().down('#WHR314_VW_DUYMD').getValue(), 'Ymd');

		var sDateTitle = '(' + sDuymd.substring(0, 4) + '년' + sDuymd.substring(4, 6) + '월' + sDuymd.substring(6, 8) + '일)'
		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '일근태등록현황' + sDateTitle,
				fileName: '일근태등록현황' + sDateTitle + '.xlsx',
				includeSummary: true
			});
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView(obj)
	 * 내용설명 : 근무조별 근태설정 조회
	 *-------------------------------------------------------------------------*/
	onView: function () {

		var me = this;

		var grid = me.getView().down('#grid_01');
		grid.store.sorters.clear();
		var store = this.getViewModel().getStore('store_01');
		var view = me.getView();

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				DUYMD: Ext.util.Format.date(me.getView().down('#WHR314_VW_DUYMD').getValue(), 'Ymd'),

				JIGROUP: me.getView().down('#WHR314_VW_cboJiGroup').getValue(),
				PAYTYPE: me.getView().down('#WHR314_VW_cboPayType').getValue(),
				WG_CODE: me.getView().down('#WHR314_VW_cboWG').getValue(),

				DEPTNM: me.getView().down('#tfDept').getValue(),
				EMPLOYEENM: me.getView().down('#tfEmployee').getValue(),
				DEF_WG_ATTEND_GBN: me.getView().down('#WHR314_VW_cboChul_02').getValue()

			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView_Kt(obj)
	 * 내용설명 : 근태기연동 조회
	 * 작성자 : 유은조
	 *-------------------------------------------------------------------------*/
	onView_Kt: function () {
		var me = this;
		var view = me.getView();

		var grid = view.down('#grid_01');
		var store_01 = grid.getStore();

		// 선택체크
		var records_01 = [];
		store_01.each(function (rec) {
			if (rec.get('SELECT_FLAG') === true) {
				records_01.push(rec);
			}
		});

		if (records_01.length === 0) {
			showToast('알림', '대상을 선택하세요.');
			return;
		}

		var bKtData = false;
		var strHdGbn = view.down('#WHR314_VW_cboHDGbn').getValue();
		var store_02 = me.getViewModel().getStore('store_SecomData');

		store_02.load({
			params: {

				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				DUYMD: Ext.util.Format.date(me.getView().down('#WHR314_VW_DUYMD').getValue(), 'Ymd'),
				PAY_GROUP_CODE: me.getView().down('#WHR314_VW_cboJiGroup').getValue(),
				PAY_TYPE_CODE: me.getView().down('#WHR314_VW_cboPayType').getValue(),
				EMPLOYEE_NAME: me.getView().down('#tfEmployee').getValue(),
				DEPARTMENT_NAME: me.getView().down('#tfDept').getValue()

			},
			callback: function (records, op, success) {
				if (success) {

					// 먼저 함수를 정의한다.
					repeatKtData = function (i, callback) {
						setTimeout(function () {
							var rec = records_01[i];

							// 먼저 함수를 정의한다.
							repeatKtData2 = function (j, callback2) {
								var rec_01 = records[j];

								//WG_ATTEND_GBN ='003' 연차, '004' 반차일 경우는 출퇴근 시간 불러옴
								if (rec.get('KT_DATA_FLAG') != '1' || rec.get('WG_ATTEND_GBN') == '003' || rec.get('WG_ATTEND_GBN') == '004') {
									if (bKtData == false) {
										if (rec_01.get('WG_PRDFROM') || rec_01.get('WG_PRDTO')) {
											bKtData = true;
										}
									}

									if (rec.get('WG_CODE') == '' || rec.get('WG_CODE') == null) {
										rec.set('WG_CODE', '001');
									}

									if (rec.get('EMPLOYEE_NO') == rec_01.get('EMPLOYEE_NO')) {

										if (rec_01.get('WG_PRDFROM') != '' && rec.get('WG_PRDFROM') != rec_01.get('WG_PRDFROM')) {
											rec.set('WG_PRDFROM', rec_01.get('WG_PRDFROM'));
											if (rec.get('WG_ATTEND_GBN') != '004') {
												if (strHdGbn != '001') {
													rec.set('DS05', 1);
												} else {
													rec.set('DS01', 1);
													rec.set('DS16', 1);
												}
											}
											var DefChulGbn = me.getView().down('#WHR314_VW_cboChul_01').getValue();
											if (rec.get('WG_ATTEND_GBN') != DefChulGbn) {
												//WG_ATTEND_GBN ='003' 연차, '004' 반차일 경우는 출근구분 변경 안함
												if (rec.get('WG_ATTEND_GBN') != '003' && rec.get('WG_ATTEND_GBN') != '004') {
													rec.set('WG_ATTEND_GBN', DefChulGbn);
												}
											}
										}
										if (rec_01.get('WG_PRDTO') != '' && rec.get('WG_PRDTO') != rec_01.get('WG_PRDTO')) {
											rec.set('WG_PRDTO', rec_01.get('WG_PRDTO'));
											if (rec.get('WG_ATTEND_GBN') != '004') {
												if (strHdGbn != '001') {
													rec.set('DS05', 1);
												} else {
													rec.set('DS01', 1);
													rec.set('DS16', 1);
												}
											}
											var DefChulGbn = me.getView().down('#WHR314_VW_cboChul_01').getValue();
											if (rec.get('WG_ATTEND_GBN') != DefChulGbn) {
												//WG_ATTEND_GBN ='003' 연차, '004' 반차일 경우는 출근구분 변경 안함
												if (rec.get('WG_ATTEND_GBN') != '003' && rec.get('WG_ATTEND_GBN') != '004') {
													rec.set('WG_ATTEND_GBN', DefChulGbn);
												}
											}
										}
										var WgCode = rec.get('WG_CODE');
										if (rec_01.get('WG_PRDFROM') != '' && rec_01.get('WG_PRDTO') != '') {
											if (rec_01.get('WG_PRDFROM') > rec_01.get('WG_PRDTO')) {
												if (rec.get('WG_CODE') == '001') {
													rec.set('WG_CODE', '002');
													WgCode = '002';
												}
											}
											if (strHdGbn != '001') {
												rec.set('DS01', 0);  // 근로일수
												rec.set('DS02', 0);  // 기본시간
												rec.set('DS16', 0);  // 출근일수
												rec.set('DS03', 0);  // 연장시간
												rec.set('DS05', 1);  // 휴일근로
											} else {
												rec.set('DS05', 0);  // 휴일근로
												rec.set('DS23', 0);  // 휴일기본
												rec.set('DS24', 0);  // 휴일연장
												rec.set('DS01', 1);  // 근로일수
												rec.set('DS16', 1);  // 출근일수
											}

											me.uLCalKTTimeSvr(rec_01.get('WG_PRDFROM'), rec_01.get('WG_PRDTO'), '', '', WgCode, strHdGbn, rec);
										}
										//									continue;
										callback2();
									}
								}

								if (j >= store_02.getCount() - 1) {
									callback2();
								} else {
									repeatKtData2(j + 1, callback2);
								}
							}

							// 이제 함수를 실행한다.
							repeatKtData2(0, function () {
								// 함수의 실행이 모두 끝난 뒤에 이곳에 있는 코드가 실행된다.
								//							console.log('done2');
							});
							if (i >= records_01.length - 1) {
								callback();
							} else {
								repeatKtData(i + 1, callback);
							}
						}, 1);
					}

					// 이제 함수를 실행한다.
					repeatKtData(0, function () {
						// 함수의 실행이 모두 끝난 뒤에 이곳에 있는 코드가 실행된다.
						store_01.each(function (rec) {
							if (rec.get('SELECT_FLAG') === true) {

								var fromTime = rec.get('WG_PRDFROM');
								var toTime = rec.get('WG_PRDTO');
								// 출근,퇴근 시간 없으면 체크 해제
								if (Ext.isEmpty(fromTime) && Ext.isEmpty(toTime)) {
									rec.set('SELECT_FLAG', false);
								}
							}
						});
						if (bKtData == false) {
							showToast('알림', '근태기의 근태자료가 없습니다!');
							return;
						}
					});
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

			if (c.itemId == 'tfDept') {
				if (!win) {
					win = Ext.create({ xtype: 'FrmHR108_Window' });
					win.getController().onSetView(me, c.up('grid'), 'Dept');

				}
				win.show();
			} else if (c.itemId == 'tfEmployee') {
				if (!win) {
					win = Ext.create({ xtype: 'FrmHR107_Window' });
					win.getController().onSetView(me, c.up('grid'), 'Employee');

				}
				win.show();

			}

		}

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnClick(obj)
	 * 내용설명 : 행삭제, 행추가 버튼기능 호출함수
	 *-------------------------------------------------------------------------*/
	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			//			case 'BtnAdd01': {
			//				me.onBtnAdd01(btn);
			//				break;
			//			}
			//			case 'BtnDelete01': {
			//				me.onBtnDelete(btn);
			//				break;
			//			}
			case 'WHR314_VW_btnGetKt': {

				//				showToast('알림', '준비중입니다.');	
				//				return;

				var DUYMD = Ext.util.Format.date(me.getView().down('#WHR314_VW_DUYMD').getValue(), 'Ymd');
				var FINISH_DAY = Ext.util.Format.date(me.getView().down('#getFINISH_DAY').getValue(), 'Ymd');

				if (FINISH_DAY >= DUYMD) {
					showToast('알림', '마감일 이전 데이터는 변경할 수 없습니다.');
					return;
				}

				me.onBtn_WHR314_VW_btnGetKt(btn);
				break;
			}
			case 'btnStndReg': {

				var grid = me.getView().down('#grid_01');
				var store_01 = grid.getStore();
				var RegCheck = false;

				store_01.each(function (record) {
					if (record.get('SELECT_FLAG') == true) {
						RegCheck = true;
					}
				});

				if (!RegCheck) {
					showToast('알림', '선택된  사원이 없습니다.');
					return;
				}

				var DUYMD = Ext.util.Format.date(me.getView().down('#WHR314_VW_DUYMD').getValue(), 'Ymd');
				var FINISH_DAY = Ext.util.Format.date(me.getView().down('#getFINISH_DAY').getValue(), 'Ymd');

				if (FINISH_DAY >= DUYMD) {
					showToast('알림', '마감일 이전 데이터는 변경할 수 없습니다.');
					return;
				}

				var win = new Ext.Window({
					modal: true,
					width: 500,
					resizable: false,
					layout: 'fit',
					items: [{
						xtype: 'WHR314_WIN01',
						flex: 1,
						width: '100%',
						baseParams: {
							ParmaFunc: 'WHR314WindowSet'
						}
					}]
				});
				win.show();
				break;
			}
			case 'WHR314_VW_btnCalKt': {
				var DUYMD = Ext.util.Format.date(me.getView().down('#WHR314_VW_DUYMD').getValue(), 'Ymd');
				var FINISH_DAY = Ext.util.Format.date(me.getView().down('#getFINISH_DAY').getValue(), 'Ymd');

				if (FINISH_DAY >= DUYMD) {
					showToast('알림', '마감일 이전 데이터는 변경할 수 없습니다.');
					return;
				}

				me.onBtn_WHR314_VW_btnCalKt(btn);
				break;
			}
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtn_WHR314_VW_btnGetKt(obj)
	 * 내용설명 : 근태기연동 실행함수
	 * 작성자 : 유은조
	 *-------------------------------------------------------------------------*/
	onBtn_WHR314_VW_btnGetKt: function (btn) {
		var me = this; var me = this;
		var view = me.getView();

		var grid = view.down('#grid_01');
		var store = grid.getStore();

		// 체크된 행만 추출
		var selected = store.queryBy(function (rec) {
			return rec.get('SELECT_FLAG') === true;
		});

		if (selected.length === 0) {
			showToast('알림', '대상을 선택하세요.');
			return;
		}

		// 근태기연동 대상
		var empList = [];
		selected.each(function (rec) {
			var empNo = rec.get('EMPLOYEE_NO');
			if (empNo) {
				empList.push(empNo.trim()); // 앞뒤 공백 제거
			}
		});

		var store_01 = me.getViewModel().getStore('store_TIN313');
		store_01.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				DUYMD: Ext.util.Format.date(me.getView().down('#WHR314_VW_DUYMD').getValue(), 'Ymd'),
				EMP_LIST: empList.join(',')

			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length != 0) {

						Ext.MessageBox.show({
							title: '알림',
							msg: '기존 근무시간 내역이 존재합니다. 근무시간을 새로 불러오시겠습니까?(근태신청 반영 내역은 유지됩니다.)',
							buttons: Ext.Msg.YESNO,
							icon: Ext.MessageBox.WARNING,
							buttonText: {
								yes: '예(Y)',
								no: '아니요(N)'
							},
							fn: function (btn) {
								if (btn == 'yes') {
									me.onView_Kt();
								}
							}
						});

					} else {
						me.onView_Kt();
					}
				}
			}
		});

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtn_WHR314_VW_btnCalKt(obj)
	 * 내용설명 : 근태재계산 실행함수 
	 *-------------------------------------------------------------------------*/
	onBtn_WHR314_VW_btnCalKt: function (btn) {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store_01 = grid.getStore();
		var records_01 = store_01.getRange();
		var RegCheck = false;
		var strHdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();
		var strChulGbn02 = me.getView().down('#WHR314_VW_cboChul_02').getValue();

		store_01.each(function (record) {
			if (record.get('SELECT_FLAG') == true) {
				RegCheck = true;
			}
		});

		if (!RegCheck) {
			showToast('알림', '선택된  사원이 없습니다.');
			return;
		}

		// 먼저 함수를 정의한다.
		repeatKtData = function (i, callback) {
			setTimeout(function () {
				var record = records_01[i];

				if (record.get('SELECT_FLAG') == true) {

					var KmFTime = record.get("WG_PRDFROM");
					var KmTTime = record.get("WG_PRDTO");
					var WgCode = record.get("WG_CODE");

					if (KmFTime != '' && KmTTime != '') {
						if (strHdGbn != '001') {
							// 평일 관련 DS 초기화
							record.set('DS01', 0);  // 근로일수
							record.set('DS02', 0);  // 기본시간
							record.set('DS16', 0);  // 출근일수
							record.set('DS03', 0);  // 연장시간
							// 휴일 DS 세팅
							record.set('DS05', 1);  // 휴일근로
						} else {
							// 휴일 관련 DS 초기화
							record.set('DS05', 0);  // 휴일근로
							record.set('DS23', 0);  // 휴일기본
							record.set('DS24', 0);  // 휴일연장
							// 평일 DS 세팅
							record.set('DS01', 1);  // 근로일수
							record.set('DS16', 1);  // 출근일수
						}
						me.uLCalKTTimeSvr(KmFTime, KmTTime, '', '', WgCode, strHdGbn, record);
					}
				}

				if (i >= store_01.getCount() - 1) {
					callback();
				} else {
					repeatKtData(i + 1, callback);
				}
			}, 1);
		}

		// 이제 함수를 실행한다.
		repeatKtData(0, function () {
			// 함수의 실행이 모두 끝난 뒤에 이곳에 있는 코드가 실행된다.
			store_01.each(function (rec) {
				if (rec.get('SELECT_FLAG') === true) {
					var fromTime = rec.get('WG_PRDFROM');
					var toTime = rec.get('WG_PRDTO');
					// 출근,퇴근 시간 없으면 체크 해제
					if (Ext.isEmpty(fromTime) && Ext.isEmpty(toTime)) {
						rec.set('SELECT_FLAG', false);
					}
				}
			});
		});

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : setValue(obj)
	 * 내용설명 : 기본근태사항적용 실행함수
	 * 수 정 자 : 유은조
	 *-------------------------------------------------------------------------*/
	onSetWorkTime: function (view) {
		var me = this;

		var strHdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();
		var strChulGbn02 = me.getView().down('#WHR314_VW_cboChul_02').getValue();
		var RegCheck = false;
		//근무조별 일근태등록 화면의 그리드를 가져온다
		var grid_01 = me.getView().down('#grid_01');
		var store_01 = grid_01.getStore();
		var rec_01 = store_01.getRange();

		//근무시간 그리드를 가져온다.
		var grid_02 = view.getView().down('#grid_01');
		var store_02 = grid_02.getStore();
		var rec_02 = store_02.getRange();

		var hdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();

		store_01.each(function (record) {
			if (record.get('SELECT_FLAG') == true) {
				RegCheck = true;
			}
		});

		if (!RegCheck) {
			showToast('알림', '선택된  사원이 없습니다.');
			return;
		}

		// 먼저 함수를 정의한다.
		repeatKtData = function (i, callback) {
			setTimeout(function () {
				var sourRec = rec_01[i];

				if (sourRec.get('SELECT_FLAG') == true) {
					sourRec.set('WG_ATTEND_GBN', '001')
					if (sourRec.get('WG_ATTEND_GBN') == '001') {

						// 먼저 함수를 정의한다.
						repeatKtData2 = function (j, callback2) {
							var destRec = rec_02[j];

							//							var WgCode = sourRec.get('WG_CODE');
							//							me.uLCalKTTimeSvr(destRec.get('WG_FROM'), destRec.get('WG_TO'), '', '', WgCode, strHdGbn, sourRec);
							//							
							//							sourRec.set('DS01',1);
							//							sourRec.set('DS16',1);
							//							
							//							callback2();

							if (destRec.get('SELECT_FLAG') == true) {
								if (sourRec.get('WG_CODE') == destRec.get('WG_CODE')) {

									sourRec.set('WG_PRDFROM', destRec.get('WG_FROM'));
									sourRec.set('WG_PRDTO', destRec.get('WG_TO'));

									var WgCode = sourRec.get('WG_CODE');

									if (strHdGbn != '001') {
										sourRec.set('DS01', 0);
										sourRec.set('DS02', 0);
										sourRec.set('DS16', 0);
										sourRec.set('DS03', 0);
										sourRec.set('DS05', 1);
									} else {
										sourRec.set('DS05', 0);
										sourRec.set('DS23', 0);
										sourRec.set('DS24', 0);
										sourRec.set('DS01', 1);
										sourRec.set('DS16', 1);
									}


									me.uLCalKTTimeSvr(destRec.get('WG_FROM'), destRec.get('WG_TO'), '', '', WgCode, strHdGbn, sourRec);

									callback2();
								}
							}

							if (j >= store_02.getCount() - 1) {
								callback2();
							} else {
								repeatKtData2(j + 1, callback2);
							}
						}

						// 이제 함수를 실행한다.
						repeatKtData2(0, function () {
							// 함수의 실행이 모두 끝난 뒤에 이곳에 있는 코드가 실행된다.
							//				console.log('done2');
						});
						if (i >= store_01.getCount() - 1) {
							callback();
						} else {
							repeatKtData(i + 1, callback);
						}
					}
					else {
						if (i >= store_01.getCount() - 1) {
							callback();
						} else {
							repeatKtData(i + 1, callback);
						}
					}
				}
				else {
					if (i >= store_01.getCount() - 1) {
						callback();
					} else {
						repeatKtData(i + 1, callback);
					}
				}
			}, 1);
		}

		// 이제 함수를 실행한다.
		repeatKtData(0, function () {
			// 함수의 실행이 모두 끝난 뒤에 이곳에 있는 코드가 실행된다.
			//			console.log('done');
			view.getView().up('.window').close();
		});
	},

	onRenderer_storeCombo_01: function (value, meta, rec) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_WorkForce');
		var record = store.findRecord('WG_CODE', value);

		if (record) {
			value = record.get('WG_NAME');
		}

		if (value == null || value == 'null') {
			value = '';
		}
		return value;
	},
	onRenderer_storeCombo_02: function (value, meta, rec) {
		var me = this;
		var newvalue;
		var value_data;

		var store = this.getViewModel().getStore('cboStore_CHUL_GBN1');
		var record = store.findRecord('CODE_ID2', value);
		if (record) {
			value = record.get('CODE_NAME_FULL');
			value_data = record.get('CODE_ID2');
			//출장[007],교육[017],훈련[006],병가[016]
			if (value_data == '007' || value_data == '008' || value_data == '017' || value_data == '006' || value_data == '016') {
				newvalue = "<span style='color:blue;' >" + value + "</span>";
			}
			//연차[003],반차[004],무급휴가[005]
			else if (value_data == '003' || value_data == '004' || value_data == '005') {
				newvalue = "<span style='color:red;' >" + value + "</span>";
			}
			else {
				newvalue = "<span style='color:black;' >" + value + "</span>";
			}

		}

		if (value == null || value == 'null') {
			value = '';
			newvalue = value;
		}
		return newvalue;
	},

	Lfn_Set_KtTime: function (fTime, tTime, rtnFlag) {
		var me = this;
		var ReturnTime;

		var STimeHH;
		var ETimeHH;
		var STimeMM;
		var ETimeMM;

		var RtnHour;
		var RtnMin;

		STimeHH = fTime.substr(0, 2);
		ETimeHH = tTime.substr(0, 2);
		STimeMM = fTime.substr(2, 2);
		ETimeMM = tTime.substr(2, 2);

		if (parseFloat(ETimeMM) >= parseFloat(STimeMM)) {
			RtnMin = parseFloat(ETimeMM) - parseFloat(STimeMM);
			RtnHour = parseFloat(ETimeHH) - parseFloat(STimeHH);
		}
		else {
			RtnMin = parseFloat(ETimeMM) + 60 - parseFloat(STimeMM);
			RtnHour = parseFloat(ETimeHH) - parseFloat(STimeHH) - 1;
		}

		if (RtnMin < 0) {
			RtnMin = 0;
		}

		if (RtnHour < 0) {
			RtnHour = 0;
			RtnMin = 0;
		}

		if (rtnFlag == '0') {
			ReturnTime = me.uLZerofill(String(RtnHour), 2, '0') + me.uLZerofill(String(RtnMin), 2, '0');

			return ReturnTime;
		}
		else if (rtnFlag == '1') {
			if (RtnMin >= 0 && RtnMin <= 29) {
				RtnMin = 0;
			}
			else if (RtnMin >= 30 && RtnMin <= 59) {
				RtnMin = 5;
			}
			if (RtnMin == 1) {
				RtnHour = RtnHour + 1;
				RtnMin = 0;
			}

			ReturnTime = String(RtnHour) + '.' + String(RtnMin);

			return ReturnTime;
		}
		else if (rtnFlag == '2') {
			if (RtnMin == 0) {
				RtnMin = 0;
			}
			else if (RtnMin > 0 && RtnMin <= 30) {
				RtnMin = 5;
			}
			else if (RtnMin >= 31 && RtnMin <= 59) {
				RtnMin = 1;
			}
			if (RtnMin == 1) {
				RtnHour = RtnHour + 1;
				RtnMin = 0;
			}

			ReturnTime = String(RtnHour) + '.' + String(RtnMin);

			return ReturnTime;
		}

	},
	uLZerofill: function (str, n, chr) {
		var i;
		str += ""; // 오류 방지를 위해 문자열로 변환
		if (chr == undefined) chr = ' ';
		c = '';
		if (n < 0) {
			for (i = str.length; i < -n; i++) c += chr;
			return str + c;
		}
		else {
			for (i = str.length; i < n; i++) c += chr;
			return c + str;
		}
	},
	uLisNumber: function (s) {
		s += ''; // 문자열로 변환
		s = s.replace(/^\s*|\s*$/g, ''); // 좌우 공백 제거
		if (s == '' || isNaN(s)) return false;
		return true;
	},

	/*
	 함수명 : uLGridcellChange
	 기능   : Grid editor 이벤트 발생감지
	*/
	uLGridcellChange: function (grid, e, opts) {
		var me = this;
		var nGrid01 = me.getView().down('#grid_01');
		var sel_model = nGrid01.getSelectionModel();
		var record = sel_model.getSelection()[0];
		var strChulGbn02 = me.getView().down('#WHR314_VW_cboChul_02').getValue();
		var hdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();

		var TimeHHMM;
		var TimeHH;
		var TimeMM;
		var WgCode;

		if (e.field == 'DS02') {
			return;
		}

		if (record.get('WG_ATTEND_GBN') == '020') {
			if (record.get('YEAR_VACATION_CNT') >= 4) {
				record.set('WG_ATTEND_GBN', record.getPrevious('WG_ATTEND_GBN'));
				return;
			}
		}

		if (e.field == 'WG_PRDFROM' || e.field == 'WG_PRDTO' || e.field == 'WG_PRDFROM2' || e.field == 'WG_PRDTO2') {
			record.set('SELECT_FLAG', '1');
			WHR314_KmFTime = record.get("WG_PRDFROM");
			WHR314_KmTTime = record.get("WG_PRDTO");
			WHR314_OuFTime = record.get("WG_PRDFROM2");
			WHR314_OuTTime = record.get("WG_PRDTO2");
			if (e.field == 'WG_PRDFROM') {
				TimeHHMM = record.get("WG_PRDFROM");

				if (me.uLisNumber(TimeHHMM) == false) {
					record.set("WG_PRDFROM", "");
				}

				if (TimeHHMM.length != 4 && TimeHHMM != '') {
					showToast('알림', '출근시간정보가 올바르지 않습니다!');
					record.set("WG_PRDFROM", "");
					return;
				}

				TimeHH = TimeHHMM.substr(0, 2);
				TimeMM = TimeHHMM.substr(2, 2);

				if (parseFloat(TimeHH) > 23) {
					showToast('알림', '출근시간정보가 올바르지 않습니다!');
					record.set("WG_PRDFROM", "");
					return;
				}
				if (parseFloat(TimeMM) > 59) {
					showToast('알림', '출근시간정보가 올바르지 않습니다!');
					record.set("WG_PRDFROM", "");
					return;
				}
			}

			if (e.field == 'WG_PRDTO') {
				TimeHHMM = record.get("WG_PRDTO");

				if (me.uLisNumber(TimeHHMM) == false) {
					record.set("WG_PRDTO", "");
				}

				if (TimeHHMM.length != 4 && TimeHHMM != '') {
					showToast('알림', '퇴근시간정보가 올바르지 않습니다!');
					record.set("WG_PRDTO", "");
					return;
				}

				TimeHH = TimeHHMM.substr(0, 2);
				TimeMM = TimeHHMM.substr(2, 2);

				if (parseFloat(TimeHH) > 23) {
					showToast('알림', '퇴근시간정보가 올바르지 않습니다!');
					record.set("WG_PRDTO", "");
					return;
				}
				if (parseFloat(TimeMM) > 59) {
					showToast('알림', '퇴근시간정보가 올바르지 않습니다!');
					record.set("WG_PRDTO", "");
					return;
				}
			}

			if (WHR314_KmFTime != '' && WHR314_KmTTime != '') {
				WgCode = record.get("WG_CODE");
				//				me.uLCalKTTime(WHR314_KmFTime, WHR314_KmTTime, WgCode);

				if (hdGbn != '001') {
					record.set('DS01', 0);  // 근로일수
					record.set('DS02', 0);  // 기본시간
					record.set('DS16', 0);  // 출근일수
					record.set('DS03', 0);  // 연장시간
					record.set('DS05', 1);  // 휴일근로
				} else {
					record.set('DS05', 0);  // 휴일근로
					record.set('DS23', 0);  // 휴일기본
					record.set('DS24', 0);  // 휴일연장
					record.set('DS01', 1);  // 근로일수
					record.set('DS16', 1);  // 출근일수
				}
			}
			else if (WHR314_KmFTime == '' && WHR314_KmTTime == '') {
				WgCode = record.get("WG_CODE");
				//				me.uLCalKTTime(WHR314_KmFTime, WHR314_KmTTime, WgCode);

				if (hdGbn != '001') {
					record.set('DS05', 0);
				} else {
					record.set('DS01', 0);
					record.set('DS16', 0);
				}

			}
			if (WHR314_OuFTime != '' && WHR314_OuTTime != '') {
				var OcHr = me.Lfn_Set_KtTime(WHR314_OuFTime, WHR314_OuTTime, '2');
				OcHr = parseFloat(OcHr);
				record.set('DS17', OcHr);
				WgCode = record.get("WG_CODE");
				if (WHR314_KmFTime != '' && WHR314_KmTTime != '') {
					//					me.uLCalKTTime(WHR314_KmFTime, WHR314_KmTTime, WgCode)
				}
			}
			else if (WHR314_OuFTime == '' && WHR314_OuTTime == '') {
				var CalOcHr = record.get('DS17');
				if (CalOcHr > 0) {
					record.set('DS17', 0);
				}
				WgCode = record.get("WG_CODE");
				if (WHR314_KmFTime != '' && WHR314_KmTTime != '') {
					//					me.uLCalKTTime(WHR314_KmFTime, WHR314_KmTTime, WgCode);
				}
			}
			var strHdGbn = me.getView().down('#WHR314_VW_cboHDGbn').getValue();
			me.uLCalKTTimeSvr(WHR314_KmFTime, WHR314_KmTTime, WHR314_OuFTime, WHR314_OuTTime, WgCode, strHdGbn);
		}
	},

	uLCalKTTimeSvr: function (fTime, tTime, fTime2, tTime2, JYCode, HDCode, RevRecord) {
		var me = this;

		var nGrid01 = me.getView().down('#grid_01');
		var sel_model = nGrid01.getSelectionModel();
		var record;

		if (RevRecord) {
			record = RevRecord;
		}
		else {
			record = sel_model.getSelection()[0];
		}

		var storeFunction = Ext.getStore('common.store_Function');
		storeFunction.load({
			url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_01_CALKT',
			params: {
				FACTORY_CODE: me.getView().down('#WHR314_VW_cboFactory').getValue(),
				FROM_TIME: fTime,
				TO_TIME: tTime,
				FROM_TIME2: fTime2,
				TO_TIME2: tTime2,
				WG_CODE: JYCode,
				WG_HDGBN: HDCode,
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					var attendGbn = record.get('WG_ATTEND_GBN');

					for (var i = 0; i < records.length; i++) {

						var dsCode = records[i].get('DS_CODE');
						var calTime = records[i].get('CAL_TIME');

						// 반차일 때: 시간 계산 DS는 세팅 안 함
						if (attendGbn == '004') {

							// 시간 계산 계열만 제외
							if (
								dsCode == 'DS02' || // 기본시간
								dsCode == 'DS03' || // 지각시간
								dsCode == 'DS12' || // 조퇴시간
								dsCode == 'DS06' || // 연장시간
								dsCode == 'DS08'    // 야간시간
							) {
								continue;
							}
						}

						// 정상 set
						if (HDCode != '001') {
							if (dsCode == 'DS02') {
								var calcFrom = fTime <= '0930' ? '0900' : fTime;
								var stdTo = tTime >= '1800' ? '1800' : tTime;

								var ds23Time = parseFloat(me.Lfn_Set_KtTime(calcFrom, stdTo, '1'));

								// 점심시간 12:00~13:00 범위가 근무시간에 포함되면 1시간 차감
								var lunchFrom = '1200';
								var lunchTo = '1300';

								if (calcFrom <= lunchFrom && stdTo >= lunchTo) {
									// 점심시간 전체 포함
									ds23Time = ds23Time - 1;
								} else if (calcFrom > lunchFrom && calcFrom < lunchTo && stdTo >= lunchTo) {
									// 점심시간 중간에 출근
									ds23Time = ds23Time - parseFloat(me.Lfn_Set_KtTime(calcFrom, lunchTo, '1'));
								} else if (calcFrom <= lunchFrom && stdTo > lunchFrom && stdTo < lunchTo) {
									// 점심시간 중간에 퇴근
									ds23Time = ds23Time - parseFloat(me.Lfn_Set_KtTime(lunchFrom, stdTo, '1'));
								}

								if (ds23Time < 0) ds23Time = 0;
								record.set('DS23', ds23Time);
							} else if (dsCode == 'DS03') {
								record.set('DS24', calTime);
							} else {
								record.set(dsCode, calTime);
							}
							continue;
						}

						record.set(dsCode, calTime);

					}

					if (attendGbn == '004') {
						record.set('DS01', 0.5); // 근로일수
						record.set('DS02', 4);   // 기본시간
						record.set('DS16', 0.5); // 출근일수
						record.set('DS07', 0.5); // 연차일수
						//record.set('DS12', 0);   // 조퇴시간
						//record.set('DS10', 0);   // 지각시간

					}
				}
			}

		})
	},
	uLCalKTTime: function (fTime, tTime, JYCode, RevRecord) {
		var me = this;

		var nGrid01 = me.getView().down('#grid_01');
		var sel_model = nGrid01.getSelectionModel();

		if (RevRecord) {
			var record = RevRecord;
		}
		else {
			var record = sel_model.getSelection()[0];
		}

		if (JYCode == '001') {
			var store = me.getViewModel().getStore('store_KtJ');
			var store2 = me.getViewModel().getStore('store_KtJH');
		}
		else if (JYCode == '002') {
			var store = me.getViewModel().getStore('store_KtY');
			var store2 = me.getViewModel().getStore('store_KtYH');
		}
		else if (JYCode == '003') {
			var store = me.getViewModel().getStore('store_KtY2');
			var store2 = me.getViewModel().getStore('store_KtYH2');
		}

		var KmFromTime;
		var KmToTime;
		var KmJiTime = '';
		var KmJoTime = '';
		var strJiCd = '';
		var strJoCd = '';
		var strOcCd = '';
		var calJiTime;
		var calJoTime;
		var calOcTime;
		var addTime = 0;
		var RloseTime = 0;
		var loseTime = 0;

		var strDsCd;
		var WgFromTime;
		var WgToTime;
		var WgDefFlag;

		var KmFromTime2 = record.get('WG_PRDFROM2');
		var KmToTime2 = record.get('WG_PRDTO2');
		var bOcHrChg = false;
		var WgNotDefCnt = 0;

		var records = store.getRange();

		for (var i = 0; i < records.length; i++) {
			var rec = records[i];

			WgDefFlag = rec.get('GBN_4');

			if (fTime == '' && tTime == '') {
				strDsCd = 'DS' + rec.get('DS_CODE');
				record.set(strDsCd, 0);
			}
			else {
				if (KmJiTime == '') {
					KmJiTime = rec.get('WG_LATE_TIME');
					strJiCd = 'DS' + rec.get('WG_LATE_CODE');

					if (fTime > KmJiTime && fTime != '') {
						calJiTime = me.Lfn_Set_KtTime(KmJiTime, fTime, '2');
						calJiTime = parseFloat(calJiTime);
						record.set(strJiCd, calJiTime);
						loseTime = parseFloat(loseTime) + parseFloat(calJiTime);
						RloseTime = loseTime;
					}
					else {
						record.set(strJiCd, 0);
					}
				}
				if (KmJoTime == '') {
					KmJoTime = rec.get('WG_EARLY_TIME');
					strJoCd = 'DS' + rec.get('WG_EARLY_CODE');

					if (tTime < KmJoTime && fTime < tTime && fTime != '') {
						calJoTime = me.Lfn_Set_KtTime(tTime, KmJoTime, '2');
						calJoTime = parseFloat(calJoTime);
						record.set(strJoCd, calJoTime);
						loseTime = parseFloat(loseTime) + parseFloat(calJoTime);
						RloseTime = loseTime;
					}
					else {
						record.set(strJoCd, 0);
					}
				}
				if (strOcCd == '') {
					strOcCd = 'DS' + rec.get('WG_OUT_CODE');
					var calOcTime = record.get(strOcCd);
					loseTime = parseFloat(loseTime) + parseFloat(calOcTime);
				}

				KmFromTime = fTime;
				KmToTime = tTime;

				if (KmFromTime > KmToTime) {
					KmToTime = parseFloat(KmToTime) + 2400;
					KmToTime = String(KmToTime);
				}

				strDsCd = 'DS' + rec.get('DS_CODE');
				WgFromTime = rec.get('WG_FROM');
				WgToTime = rec.get('WG_TO');

				if (WgFromTime > WgToTime) {
					WgToTime = parseFloat(WgToTime) + 2400;
					WgToTime = String(WgToTime);
				}

				if (WgFromTime <= '0600') {
					WgFromTime = parseFloat(WgFromTime) + 2400;
					WgFromTime = String(WgFromTime);
				}
				if (WgToTime <= '0600') {
					WgToTime = parseFloat(WgToTime) + 2400;
					WgToTime = String(WgToTime);
				}

				if (WgFromTime > KmFromTime) {
					KmFromTime = WgFromTime;
				}
				if (WgToTime < KmToTime) {
					KmToTime = WgToTime;
				}

				var CalRestHr = 0;
				var records2 = store2.getRange();
				for (var j = 0; j < records2.length; j++) {
					var rec2 = records2[j];
					var WgHFromTime = rec2.get('WG_FROM');
					var WgHToTime = rec2.get('WG_TO');

					if (WgHFromTime <= '0600') {
						WgHFromTime = parseFloat(WgHFromTime) + 2400;
						WgHFromTime = String(WgHFromTime);
					}
					if (WgHToTime <= '0600') {
						WgHToTime = parseFloat(WgHToTime) + 2400;
						WgHToTime = String(WgHToTime);
					}

					if (KmFromTime <= WgHFromTime && KmToTime >= WgHToTime) {
						CalRestHr = parseFloat(CalRestHr) + parseFloat(me.Lfn_Set_KtTime(WgHFromTime, WgHToTime, '1'));
					}
					else {
						if (KmFromTime > WgHFromTime && KmToTime < WgHToTime) {
							WgHFromTime = KmFromTime;
							CalRestHr = parseFloat(CalRestHr) + parseFloat(me.Lfn_Set_KtTime(WgHFromTime, WgHToTime, '1'));
						}
					}

					if (KmFromTime2 <= WgHFromTime && KmToTime2 >= WgHToTime) {
						if (bOcHrChg == false) {
							if (calOcTime >= 1) {
								calOcTime = parseFloat(calOcTime) - 1;
								record.set('DS17', calOcTime);
								loseTime = parseFloat(loseTime) - 1;
							}
							bOcHrChg = true;
						}
					}
				}

				CalHr = parseFloat(me.Lfn_Set_KtTime(KmFromTime, KmToTime, '1')) - parseFloat(CalRestHr);
				if (loseTime > 0 && parseFloat(CalHr) > 0) {
					CalHr = parseFloat(CalHr) - parseFloat(loseTime);
					if (CalHr > 0) {
						loseTime = 0;
					}
					else {
						loseTime = parseFloat(CalHr) * -1;
						CalHr = 0;
					}
				}
				if (parseFloat(CalHr) > 0) {
					record.set(strDsCd, CalHr);
					if (strDsCd == 'DS03') {
						addTime = parseFloat(addTime) + parseFloat(CalHr);
						record.set(strDsCd, addTime);
					}
					else {
						record.set(strDsCd, CalHr);
					}
					if (WgDefFlag != '1') {
						WgNotDefCnt = parseFloat(WgNotDefCnt) + 1;
					}
				}
				else {
					if (strDsCd == 'DS03') {
						if (addTime == 0) {
							record.set(strDsCd, 0);
						}
					}
					else {
						record.set(strDsCd, 0);
					}
				}
				if (WgDefFlag == '1') {
					if (loseTime == 0 && RloseTime > 0) {
						if (CalHr < 8) {
							record.set('DS02', parseFloat(CalHr) + parseFloat(RloseTime));
						}
					}
				}
			}
		}
	},
	onRenderer_TimeFormat: function (value, metaData, record, rowIndex, colIndex, store, view) {
		var me = this;

		var newvalue;
		var WgFromTime;
		var WgToTime;

		WgFromTime = record.getData().WG_PRDFROM;
		WgToTime = record.getData().WG_PRDTO;

		if (WgFromTime != '' && WgToTime != '') {
			//        	//출근~퇴근시간이 12시간을 초과화면 출퇴근 시간을 빨간색으로 표시(동방)
			//        	if(WgFromTime > WgToTime){
			//				WgToTime = parseFloat(WgToTime) + 2400;
			//				WgToTime = String(WgToTime);
			//			}
			//        	if(parseFloat(me.Lfn_Set_KtTime(WgFromTime, WgToTime, '1')) > 12) {
			//        		newvalue = "<span style='color:red;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
			//        	} else {
			//        		newvalue = "<span style='color:black;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
			//        	}

			//퇴근시간이 18시 이전이면 파란색, 퇴근시간이 19시 이후면 빨간색으로 표시(EQ)
			if (parseFloat(WgToTime) < 1800) {
				newvalue = "<span style='color:blue;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
			} else if (parseFloat(WgToTime) > 1900) {
				newvalue = "<span style='color:red;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
			}
			else {
				newvalue = "<span style='color:black;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
			}
		} else {
			newvalue = "<span style='color:black;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
		}
		return newvalue;
	},

	onRenderer_TimeFormat1: function (value, metaData, record, rowIndex, colIndex, store, view) {
		var me = this;

		var newvalue;
		var WgFromTime;
		var WgToTime;

		WgFromTime = record.getData().DEF_FROM_TIME;
		WgToTime = record.getData().DEF_TO_TIME;

		if (WgFromTime != '' && WgToTime != '') {
			//출근시간이 기준시간 이전이면 파란색(EQ)
			if (parseFloat(WgFromTime) > parseFloat(value)) {
				newvalue = "<span style='color:blue;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
			} else {
				newvalue = "<span style='color:black;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
			}
		} else {
			newvalue = "<span style='color:black;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
		}
		return newvalue;
	},
	onRenderer_TimeFormat2: function (value, metaData, record, rowIndex, colIndex, store, view) {
		var me = this;

		var newvalue;
		var WgFromTime;
		var WgToTime;

		WgFromTime = record.getData().DEF_FROM_TIME;
		WgToTime = record.getData().DEF_TO_TIME;

		if (WgFromTime != '' && WgToTime != '') {
			//퇴근시간이 기준시간 이후면 파란색(EQ)
			if (parseFloat(WgToTime) < parseFloat(value)) {
				newvalue = "<span style='color:blue;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
			} else {
				newvalue = "<span style='color:black;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
			}
		} else {
			newvalue = "<span style='color:black;' >" + value.replace(/^(\d{2})(\d{2})$/, '$1:$2') + "</span>";
		}
		return newvalue;
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onFinishDay()
	 * 내용설명 : 마감일 표시하여 마감일을 기준으로 계산 및 저장, 삭제를 방지하는 용도
	 *-------------------------------------------------------------------------*/
	onFinishDay: function () {
		var me = this;

		var store = this.getViewModel().getStore('store_FinishDay');
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode
			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length > 0) {
						//여기에 값세팅
						me.getView().down('#getFINISH_DAY').setValue(records[0].get('FINISH_DAY'));
					}
				}

			}
		});
	},
});