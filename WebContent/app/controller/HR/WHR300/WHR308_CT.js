/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>월별근태현황
 * 파  일  명 : WHR308_CT.js
 * 작  성  자 : 안재홍
 * 작  성  일 : 2020.01.14
 * 수정이력 
 *    1. 2020.01.14
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 월별근태현황 controller
 ***************************************************************************/
var WHR308_initLoad = false;
var WHR308_MaxCd = '00';

Ext.define('iPlusERP.controller.HR.WHR300.WHR308_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR308_CT',

	vSelect: null,
	rSelect: 0,

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control(
			{

				'WHR308_VW': {
					boxready: 'onBoxReady',
				},
				'WHR308_VW #WHR308_VW_Previous': {
					click: 'uLMonthPrevious'
				},
				'WHR308_VW #WHR308_VW_Next': {
					click: 'uLMonthNext'
				},
				'WHR308_VW combobox': {
					change: 'onComboChange',
				},
				'WHR308_VW fieldcontainer textfield': {
					keypress: this.onKeyPress
				}

			}

		);
		WHR308_initLoad = false;
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBoxReady()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onBoxReady: function () {
		var me = this;
		var cboJiGroup = me.lookupReference('cboJiGroup');
		var cboPayType = me.lookupReference('cboPayType');

		// 회사 셋팅
		me.getView().down('#WHR308_VW_cboFactory').setValue(gFactoryCode);

		// 급여지급군 셋팅
		var vmJiGroup = me.getView().getViewModel();
		var storeJiGroup = vmJiGroup.getStore('storeCombo_JiGroup');

		storeJiGroup.on(
			'load', function (s, records) {
				if (records && records.length > 0) {
					// 첫 번째 값 set
					cboJiGroup.setValue(records[0].get(cboJiGroup.valueField));
				}
			}, me, {
			single: true
		}
		);

		// 급여형태 셋팅
		var vmPayType = me.getView().getViewModel();
		var storePayType = vmPayType.getStore('storeCombo_Pay_Type');

		storePayType.on(
			'load', function (s, records) {
				if (records && records.length > 0) {
					// 첫 번째 값 set
					cboPayType.setValue(records[0].get(cboPayType.valueField));
				}
			}, me, {
			single: true
		}
		);

		me.onHeaderSet();
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onComboChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onComboChange: function (dv, newValue, oldValue, eOpts) {
		var me = this;

		switch (dv.itemId) {
			case 'WHR308_VW_cboFactory': {
				me.onView();
				break;
			}
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onExcel()
	 * 내용설명 : 엑셀변환.
	 *-------------------------------------------------------------------------*/
	onExcel: function () {
		var me = this;

		var grid = me.getView().down('#WHR308_VW_grid_01');
		var store = grid.getStore();

		var excelTitle = '월근태집계[' + me.getView().down('#WHR308_VW_yymm').getValue() + ']';
		var excelFileName = '월근태집계 현황[' + me.getView().down('#WHR308_VW_yymm').getValue() + '].xlsx';

		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: excelTitle,
				fileName: excelFileName,
				includeSummary: true
			});
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : filterStore()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	filterStore: function (value, store) {
		var me = this;

		store.clearFilter();
		if (!!value) {
			var filters = [
				new Ext.util.Filter({
					filterFn: function (item) {

						return item.get('BASE_NAME').toLowerCase().indexOf(value.toLowerCase()) > -1
							|| item.get('DEPARTMENT_NAME').toLowerCase().indexOf(value.toLowerCase()) > -1

					}
				})
			];
			store.filter(filters);
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView(obj)
	 * 내용설명 : 조회함수
	 *-------------------------------------------------------------------------*/
	onView: function () {
		var me = this;

		if (me.getView().down('#WHR308_VW_cboFactory').getValue() == null) {
			showToast('알림', '회사명을 선택하세요.');
			return;
		}

		me.onView01();

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView01(obj)
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onView01: function () {
		var me = this;

		var grid = me.getView().down('#WHR308_VW_grid_01');
		var store = me.getViewModel().getStore('store_01');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR308_VW_cboFactory').getValue(),
				PAY_TYPE_CODE: (me.getView().down('#WHR308_VW_cboPayType').getValue()) ? me.getView().down('#WHR308_VW_cboPayType').getValue() : '',//me.getView().down('#WHR308_VW_cboPayType').getValue(),
				JI_GROUP_CODE: (me.getView().down('#WHR308_VW_cboJiGroup').getValue()) ? me.getView().down('#WHR308_VW_cboJiGroup').getValue() : '',//me.getView().down('#WHR308_VW_cboJiGroup').getValue(),
				SALARY_MONTH: Ext.util.Format.date(me.getView().down('#WHR308_VW_yymm').getValue(), 'Ym'),
				SEARCH_NAME: me.getView().down('#WHR308_VW_tfTotalSearch').getValue()
			},
			callback: function (records, operation, success) {
				if (success) {
					grid.getView().refresh();
				}
			}
		});

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onHeaderSet(obj)
	 * 내용설명 : 그리드 헤더설정
	 *-------------------------------------------------------------------------*/
	onHeaderSet: function () {
		var me = this;

		var storeFunction = Ext.getStore('common.store_Function');
		if (!storeFunction) {
			storeFunction = Ext.create('iPlusERP.store.common.store_Function');
		}
		storeFunction.load({
			url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR308_01_HDSET',
			params: {
				FACTORY_CODE: me.getView().down('#WHR308_VW_cboFactory').getValue()
				//				PAY_TYPE_CODE : me.getView().down('#WHR308_VW_cboPayType').getValue()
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
							exportable: false,
							locked: true
						},
						{
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('부서명'),
							width: 120,
							dataIndex: 'DEPARTMENT_NAME',
							locked: true
						},
						{
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('사원번호'),
							width: gColdWidth_EmpNo,
							dataIndex: 'EMPLOYEE_NO',
							locked: true
						},
						{
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('직위'),
							width: 120,
							dataIndex: 'LEVEL_NAME',
							locked: true
						},
						{
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('사원성명'),
							width: gColdWidth_BaseNmHR,
							dataIndex: 'BASE_NAME',
							locked: true
						},
						{
							text: replaceLocale('근태적용일자'),
							sortable: false,
							menuDisabled: true,
							locked: true,
							columns: [
								{
									xtype: 'gridcolumn',
									align: 'center',
									menuDisabled: true,
									sortable: false,
									editable: false,
									width: 100,
									dataIndex: 'MDU_FROM',
									text: replaceLocale('From'),
									renderer: function (value, meta) {
										if (typeof value === 'string') {
											var secDate = value  // 문자열 or  숫자 데이터
											var year = secDate.substr(0, 4);
											var month = secDate.substr(4, 2);
											var day = secDate.substr(6, 2);
											var date = new Date(year, month - 1, day);

											value = date;
										}
										return Ext.util.Format.date(value, 'Y-m-d');
									}
								},
								{
									xtype: 'gridcolumn',
									align: 'center',
									menuDisabled: true,
									sortable: false,
									editable: false,
									width: 100,
									dataIndex: 'MDU_TO',
									text: replaceLocale('To'),
									renderer: function (value, meta) {
										if (typeof value === 'string') {
											var secDate = value  // 문자열 or  숫자 데이터
											var year = secDate.substr(0, 4);
											var month = secDate.substr(4, 2);
											var day = secDate.substr(6, 2);
											var date = new Date(year, month - 1, day);

											value = date;
										}
										return Ext.util.Format.date(value, 'Y-m-d');
									}
								}
							]
						}
					)

					for (var i = 1; i < records.length + 1; i++) {
						if (parseFloat(WHR308_MaxCd) < parseFloat(records[0 + i - 1].get('CODE'))) {
							WHR308_MaxCd = records[0 + i - 1].get('CODE');
						}

						vColumns.push(
							{
								xtype: 'numbercolumn',
								text: records[0 + i - 1].get('CODE_NAME'),
								align: 'center',
								sortable: true,
								menuDisabled: true,
								width: 100,
								dataIndex: 'DS' + records[0 + i - 1].get('CODE'),
								format: '0.0',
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

					var grid = me.getView().down('#WHR308_VW_grid_01');


					grid.reconfigure(null, vColumns);

					grid.getView().refresh(true);
					grid.updateLayout();
					//me.onView();
					WHR304_initLoad = true;
				}
			}
		})
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : uLMonthPrevious(obj)
	 * 내용설명 : 전월
	 *-------------------------------------------------------------------------*/
	uLMonthPrevious: function () {
		var me = this;
		var strDate;
		//        var nYymm = Ext.getCmp("IMTW901_VM_yymm").getValue();

		var nYymm = me.getView().down('#WHR308_VW_yymm').getValue();

		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate)
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, -1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = (nDate.getFullYear()).toString();
		mm = (mm[1] ? mm : '0' + mm[0]);
		//        Ext.getCmp("IMTW901_VM_yymm").setValue(yyyy + '-' + mm);
		me.getView().down('#WHR308_VW_yymm').setValue(yyyy + '-' + mm);

		this.onView();
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : uLMonthNext(obj)
	 * 내용설명 : 다음달
	 *-------------------------------------------------------------------------*/
	uLMonthNext: function () {
		var me = this;
		var strDate;
		//        var nYymm = Ext.getCmp("IMTW901_VM_yymm").getValue();
		var nYymm = me.getView().down('#WHR308_VW_yymm').getValue();
		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate)
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, 1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = (nDate.getFullYear()).toString();
		mm = (mm[1] ? mm : '0' + mm[0]);
		//        Ext.getCmp("IMTW901_VM_yymm").setValue(yyyy + '-' + mm);
		me.getView().down('#WHR308_VW_yymm').setValue(yyyy + '-' + mm);

		this.onView();
	},

	onKeyPress: function (textfield, event, options) {
		if (
			event.getKey() == event.ENTER &&
			textfield.config.xtype == 'textfield' && (textfield.itemId == 'WHR308_VW_tfTotalSearch')
		) {
			this.onView();
		}
	},

	onchange: function (field, nValue, oValue) {
		var me = this;

		switch (field.itemId) {
			case 'columWHR308_VW_tfTotalSearchns_tf01': {
				var grid = me.getView().down('#WHR308_VW_grid_01');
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
	}
});