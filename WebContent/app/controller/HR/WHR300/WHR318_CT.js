/*******************************************************************************
 * 프로그램명 : 인사급여>근태관리>기간별근태현황 
 * 파 일 명 : WHR318_CT.js 
 * 작 성 자 : 박전기
 * 작 성 일 : 2019.03.11
 * 수정이력 :
 * 수정자 : 
 * 수정내역 :
 * 설 명 :  controller
 ******************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR300.WHR318_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR318_CT',

	vSelect: null,
	WHR318_initLoad: false,
	WHR318_MaxDsCd: '0',

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		var me = this;
		this.control({
			'WHR318_VW': {
				boxready: 'onBoxReady'
			},
			'WHR318_VW datefield': {
				change: this.onDatechange
			},
			'WHR318_VW textfield': {
				specialkey: 'uLTextspecialkey'
			},
			'WHR314_VW combobox': {
				change: 'onComboChange',
			},
		});
		me.WHR318_initLoad = false;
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
	 * 이벤트명 : onBoxReady()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onBoxReady: function () {
		var me = this;
		me.getView().down('#WHR318_VW_cboFactory').setValue(gFactoryCode);

		me.onHeaderSet();
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onComboChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onComboChange: function (field) {
		var me = this;

		switch (field.itemId) {
			case 'WHR318_VW_cboFactory':
				me.onView();
				break;
		}
	},

	uLTextspecialkey: function (obj, e, eOpts) {
		if (e.getKey() == e.ENTER && obj.config.xtype == 'textfield'
			&& (obj.itemId == 'WHR318_VW_Dept'
				|| obj.itemId == 'WHR318_VW_Employee'
			)
		) {
			this.onView();
		}
	},

	onHeaderSet: function () {
		var me = this;

		var storeFunction = Ext.getStore('common.store_Function');
		if (!storeFunction) {
			storeFunction = Ext.create('iPlusERP.store.common.store_Function');
		}
		storeFunction.load({
			url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR318_01_HDSET',
			params: {
				FACTORY_CODE: me.getView().down('#WHR318_VW_cboFactory').getValue()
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
							xtype: 'gridcolumn',
							align: 'center',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('근태일자'),
							locked: true,
							dataIndex: 'DU_YMD',
							width: 100,
						},
						{
							xtype: 'gridcolumn',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('부서명'),
							locked: true,
							dataIndex: 'DEPARTMENT_NAME',
							width: 120
						},
						{
							xtype: 'gridcolumn',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('사원번호'),
							locked: true,
							width: 80,
							dataIndex: 'EMPLOYEE_NO',
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('직위'),
							locked: true,
							width: 100,
							dataIndex: 'LEVEL_NAME',
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('사원성명'),
							locked: true,
							width: 80,
							dataIndex: 'BASE_NAME',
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
							exportRenderer: true,
						},
						{
							style: 'text-align:center;',
							menuDisabled: true,
							sortable: true,
							width: 100,
							dataIndex: 'WG_ATTEND_GBN',
							text: replaceLocale('출근구분'),
							locked: true,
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
							exportRenderer: true,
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
									renderer: 'onRenderer_TimeFormat1',
									exportRenderer: true,
								},
								{
									text: replaceLocale('퇴근'),
									sortable: true,
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 80,
									dataIndex: 'WG_PRDTO',
									renderer: 'onRenderer_TimeFormat2',
									exportRenderer: true,
								},
								{
									text: replaceLocale('비고'),
									sortable: true,
									menuDisabled: true,
									width: 150,
									dataIndex: 'REMARK',
									exportRenderer: true
								}
							]
						}
					)

					for (var i = 1; i < records.length + 1; i++) {
						if (parseFloat(me.WHR318_MaxDsCd) < parseFloat(records[0 + i - 1].get('DS_CODE'))) {
							me.WHR318_MaxDsCd = records[0 + i - 1].get('DS_CODE');
						}
						vColumns.push(
							{
								xtype: 'numbercolumn',
								text: records[0 + i - 1].get('DS_NAME'),
								align: 'center',
								sortable: true,
								menuDisabled: true,
								width: 80,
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
								},
								exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
									if (parseFloat(value) > 0) {
										value = Ext.util.Format.number(value, '0,000.0');
									} else {
										value = '0.0';
									}
									return value;
								}
							}
						)
					}

					var grid = me.getView().down('#grid_01');

					grid.reconfigure(null, vColumns);
					grid.getView().refresh(true);
					grid.updateLayout();
					me.onView();
					me.WHR318_initLoad = true;
				}
			}
		})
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
	onDatechange: function (obj, newValue, oldValue, eOpts) {
		var me = this;

		//		if(obj.itemId == 'WHR318_VW_DUYMD_FROM' || obj.itemId == 'WHR318_VW_DUYMD_TO'){
		//			me.onView();
		//		}

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onNew()
	 * 내용설명 : 신규버튼 실행함수
	 *-------------------------------------------------------------------------*/
	onNew: function (btn) {
		var me = this;
	},

	onExcel: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var sDuymdF = Ext.util.Format.date(me.getView().down('#WHR318_VW_DUYMD_FROM').getValue(), 'Ymd');
		var sDuymdT = Ext.util.Format.date(me.getView().down('#WHR318_VW_DUYMD_TO').getValue(), 'Ymd');

		var sDateTitle = '(' + sDuymdF.substring(0, 4) + '년' + sDuymdF.substring(4, 6) + '월' + sDuymdF.substring(6, 8) + '일'
			+ '~' + sDuymdT.substring(0, 4) + '년' + sDuymdT.substring(4, 6) + '월' + sDuymdT.substring(6, 8) + '일)'
		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '기간별근태현황' + sDateTitle,
				fileName: '기간별근태현황' + sDateTitle + '.xlsx',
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

		var fromDt = Ext.util.Format.date(me.getView().down('#WHR318_VW_DUYMD_FROM').getValue(), 'Ymd');
		var toDt = Ext.util.Format.date(me.getView().down('#WHR318_VW_DUYMD_TO').getValue(), 'Ymd')
		if (fromDt > toDt) {
			showToast('알림', '조회기간을 확인해주세요');
			return false;
		}

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR318_VW_cboFactory').getValue(),
				DUYMD_FROM: Ext.util.Format.date(me.getView().down('#WHR318_VW_DUYMD_FROM').getValue(), 'Ymd'),
				DUYMD_TO: Ext.util.Format.date(me.getView().down('#WHR318_VW_DUYMD_TO').getValue(), 'Ymd'),
				DEPTNM: me.getView().down('#WHR318_VW_Dept').getValue(),
				EMPLOYEENM: me.getView().down('#WHR318_VW_Employee').getValue(),
			},
			callback: function (records, op, success) {
				if (success) {
					grid.getView().refresh();
				}
			}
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

	onRenderer_TimeFormat1: function (value, metaData, record, rowIndex, colIndex, store, view) {
		var me = this;

		if (!value) {
			return '';
		}

		var WgFromTime = record ? record.getData().DEF_FROM_TIME : '';
		var WgToTime = record ? record.getData().DEF_TO_TIME : '';

		var formatted = value.replace(/^(\d{2})(\d{2})$/, '$1:$2');

		if (WgFromTime && WgToTime) {
			if (parseFloat(WgFromTime) > parseFloat(value)) {
				return "<span style='color:blue;'>" + formatted + "</span>";
			}
		}

		return "<span style='color:black;'>" + formatted + "</span>";
	},

	onRenderer_TimeFormat2: function (value, metaData, record, rowIndex, colIndex, store, view) {
		if (!value) {
			return '';
		}

		var WgFromTime = record ? record.getData().DEF_FROM_TIME : '';
		var WgToTime = record ? record.getData().DEF_TO_TIME : '';

		var formatted = value.replace(/^(\d{2})(\d{2})$/, '$1:$2');

		if (WgFromTime && WgToTime) {
			if (parseFloat(WgToTime) < parseFloat(value)) {
				return "<span style='color:blue;'>" + formatted + "</span>";
			}
		}

		return "<span style='color:black;'>" + formatted + "</span>";
	},

	onchange: function (field, nValue, oValue) {
		var me = this;

		switch (field.itemId) {
			case 'WHR318_VW_Dept': {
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
			case 'WHR318_VW_Employee': {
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
	onOpenWindow: function (field) {
		var me = this;

		if (field.itemId == 'WHR318_VW_Dept') {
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

		me.getView().down('#WHR318_VW_Dept').setValue(record.get('DEPARTMENT_NAME'));
		me.getView().down('#WHR318_VW_Dept_Code').setValue(record.get('DEPT_CD'));

	}
});