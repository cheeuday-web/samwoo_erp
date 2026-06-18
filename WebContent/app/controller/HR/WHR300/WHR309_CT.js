/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>개인별월별근태현황
 * 파  일  명 : WHR309_CT.js
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.02.23
 * 설      명 : 개인별월별근태현황 controller
 ***************************************************************************/
var WHR309_initLoad = false;
var WHR309_MaxCd = '00';

Ext.define('iPlusERP.controller.HR.WHR300.WHR309_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR309_CT',

	vSelect: null,
	rSelect: 0,

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control(
			{

				'WHR309_VW': {
					afterrender: 'fnInit'
				},
				'WHR309_VW #WHR309_VW_Previous': {
					click: 'uLMonthPrevious'
				},
				'WHR309_VW #WHR309_VW_Next': {
					click: 'uLMonthNext'
				}

			}

		);
		WHR309_initLoad = false;
	},

	fnInit: function () {
		var me = this;
		me.onHeaderSet();
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView(obj)
	 * 내용설명 : 조회함수
	 *-------------------------------------------------------------------------*/
	onView: function () {
		var me = this;

		me.onView01();

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView01(obj)
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onView01: function () {
		var me = this;

		var grid = me.getView().down('#WHR309_VW_grid_01');
		var store = me.getViewModel().getStore('store_01');

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				OPMAN_CODE: gUserId,
				SALARY_MONTH: Ext.util.Format.date(me.getView().down('#WHR309_VW_yymm').getValue(), 'Ym')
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
				FACTORY_CODE: gFactoryCode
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
							text: 'No',
							exportable: false,
							locked: true
						},
						{
							sortable: true,
							menuDisabled: true,
							text: '부서명',
							width: 120,
							dataIndex: 'DEPARTMENT_NAME',
							locked: true
						},
						{
							sortable: true,
							menuDisabled: true,
							text: '사원번호',
							width: gColdWidth_EmpNo,
							dataIndex: 'EMPLOYEE_NO',
							locked: true
						},
						{
							sortable: true,
							menuDisabled: true,
							text: '직위',
							width: 120,
							dataIndex: 'LEVEL_NAME',
							locked: true
						},
						{
							sortable: true,
							menuDisabled: true,
							text: '사원성명',
							width: gColdWidth_BaseNmHR,
							dataIndex: 'BASE_NAME',
							locked: true
						},
						{
							text: '근태적용일자',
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
									text: 'From',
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
									text: 'To',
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
						if (parseFloat(WHR309_MaxCd) < parseFloat(records[0 + i - 1].get('CODE'))) {
							WHR309_MaxCd = records[0 + i - 1].get('CODE');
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

					var grid = me.getView().down('#WHR309_VW_grid_01');


					grid.reconfigure(null, vColumns);

					grid.getView().refresh(true);
					grid.updateLayout();
					//me.onView();
					WHR309_initLoad = true;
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
		var nYymm = me.getView().down('#WHR309_VW_yymm').getValue();

		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate)
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, -1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = (nDate.getFullYear()).toString();
		mm = (mm[1] ? mm : '0' + mm[0]);
		me.getView().down('#WHR309_VW_yymm').setValue(yyyy + '-' + mm);

		this.onView();
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : uLMonthNext(obj)
	 * 내용설명 : 다음달
	 *-------------------------------------------------------------------------*/
	uLMonthNext: function () {
		var me = this;
		var strDate;
		var nYymm = me.getView().down('#WHR309_VW_yymm').getValue();
		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate)
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, 1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = (nDate.getFullYear()).toString();
		mm = (mm[1] ? mm : '0' + mm[0]);
		me.getView().down('#WHR309_VW_yymm').setValue(yyyy + '-' + mm);

		this.onView();
	}
});