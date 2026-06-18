/***************************************************************************
 * 프로그램명 : 인사급여>급여통제>근속관리
 * 파  일  명 : WHR409_CT.js
 * 작  성  자 : 유은조
 * 작  성  일 : 2018.12.6
 * 수정이력 
 *    1. 2018.12.6
 *       - 수정자   : 유은조
 *       - 수정내역 : 

 * 설      명 : 근속관리 controller
 ***************************************************************************/
var WHR304_initLoad = false;
var WHR304_MaxCd = '00';

Ext.define('iPlusERP.controller.HR.WHR300.WHR304_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR304_CT',

	vSelect: null,
	rSelect: 0,

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control(
			{

				'WHR304_VW': {
					boxready: 'onBoxReady',
					beforeclose: this.onBeforeClose
				},
				'WHR304_VW #WHR304_VW_Previous': {
					click: 'uLMonthPrevious'
				},
				'WHR304_VW #WHR304_VW_Next': {
					click: 'uLMonthNext'
				},
				'WHR304_VW button': {
					click: this.onBtnClick
				},
				'WHR304_VW textfield': {
					specialkey: 'uLTextspecialkey',
				},
				'WHR304_VW combobox': {
					change: 'onComboChange',
				},
			}

		);
		WHR304_initLoad = false;

	},

	/*=========================================================================
	 * 주요 이벤트 
	 *-------------------------------------------------------------------------
	 *	1) onInit()
	 *		
	 *	2) onAfterrender()
	 *		
	 *	3) onReg(obj)
	 *		
	 *	4) onNew(obj)
	 *		
	 *	5) onDelete(obj)
	 *		
	 *	6) onView(obj)
	 *		
	 *	7) onOpenWindow(obj)
	 *
	 *	8) onSetValue(obj)		
	 *=========================================================================*/

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBeforeClose()
	 * 내용설명 : 변경내용 확인
	 *-------------------------------------------------------------------------*/
	onBeforeClose: function () {
		var me = this;

		var grid = me.getView().down('#WHR304_VW_grid_01');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); // 수정여부 확인
		var removedRecords = store.getRemovedRecords(); // 삭제여부 확인

		if (modifiedRecords.length != 0 || removedRecords.length != 0) {

			Ext.MessageBox.show({
				title: '알림',
				msg: '변경된 내역이 있습니다. <br>저장하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.INFO,
				buttonText: {
					yes: '예',
					no: '아니요',
					cancel: '취소'
				},
				fn: function (btn) {
					if (btn == 'yes') {
						me.onReg();
					} else if (btn == 'no') {

						//					form.getForm().reset(); // 폼리셋 하지않으면 form.isDirty()에서 계속 걸림
						store.commitChanges();
						me.getView().up('tabpanel').getTabBar().closeTab(me.getView().tab);

					}
				}
			});
			return false;
		}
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
		me.getView().down('#WHR304_VW_cboFactory').setValue(gFactoryCode);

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

		//마감일 셋팅
		me.onFinishDay();

		me.onHeaderSet();
	},

	uLTextspecialkey: function (obj, e, eOpts) {
		if (
			e.getKey() == e.ENTER &&
			obj.config.xtype == 'textfield' &&
			obj.id == 'WHR304_VW_tfTotalSearch'
		) {
			this.onView();
		}
	},

	onchange: function (field, nValue, oValue) {
		var me = this;

		switch (field.itemId) {
			case 'WHR304_VW_tfTotalSearch': {
				var grid = me.getView().down('#WHR304_VW_grid_01');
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

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnClick(obj)
	 * 내용설명 : 행삭제, 행추가 버튼기능 호출함수
	 *-------------------------------------------------------------------------*/
	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {

			case 'WHR304_VW_btnCalMonth': {
				var PAY_yymm = Ext.util.Format.date(me.getView().down('#WHR304_VW_yymm').getValue(), 'Ym');
				var FINISH_DAY = Ext.util.Format.date(me.getView().down('#getFINISH_DAY').getValue(), 'Ym');

				if (FINISH_DAY >= PAY_yymm) {
					showToast('알림', '마감일 이전 데이터는 변경할 수 없습니다.');
					return;
				}

				me.onBtn_WHR304_VW_btnCalMonth(btn);
				break;
			}
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtn_WHR304_VW_btnCalKt(obj)
	 * 내용설명 : onBtn_WHR304_VW_btnCalKt 
	 *-------------------------------------------------------------------------*/
	onBtn_WHR304_VW_btnCalMonth: function (btn) {
		var me = this;
		var view = me.getView();

		var grid = me.getView().down('#WHR304_VW_grid_01');
		var store = grid.getStore();
		var records = store.getRange();
		var RegCheck = false;

		store.each(function (record) {
			if (record.get('SELECT_FLAG') == true) {
				RegCheck = true;
			}
		});

		if (!RegCheck) {
			showToast('알림', '선택된 내역이 없습니다.');
			return;
		}

		view.setLoading('월근태 집계 중입니다');

		for (var i = 0; i < store.getCount(); i++) {
			var rec = store.getAt(i);
			if (rec.dirty) {
				rec.set('FACTORY_CODE', me.getView().down('#WHR304_VW_cboFactory').getValue());
				rec.set('PAY_TYPE_CODE', rec.get('PAY_TYPE_CODE'));
				rec.set('JI_GROUP_CODE', rec.get('PAY_GROUP_CODE'));

				rec.set('MDU_YM', me.getView().down('#WHR304_VW_yymm').getValue().replace("-", ""));
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IRU', 'IU');
				rec.set('GUBUN', '1');
				rec.set('MDU_FROM', rec.get('MDU_FROM_SUB'));
				rec.set('MDU_TO', rec.get('MDU_TO_SUB'));
			}
		}

		store.sync({
			params: {
				FACTORY_CODE: me.getView().down('#WHR304_VW_cboFactory').getValue(),
				PAY_TYPE_CODE: me.getView().down('#WHR304_VW_cboPayType').getValue(),
				JI_GROUP_CODE: me.getView().down('#WHR304_VW_cboJiGroup').getValue(),
				MDU_YM: me.getView().down('#WHR304_VW_yymm').getValue(),
				OPMAN_CODE: gUserId,
				GUBUN: '1'
			},
			success: function () {
				showToast('알림', '월근태를 처리 하였습니다.');
			},
			callback: function (records, op, success) {
				view.setLoading(false);
				store.reload();
			}
		})

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onComboChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onComboChange: function (dv, newValue, oldValue, eOpts) {
		var me = this;

		switch (dv.itemId) {
			case 'WHR304_VW_cboFactory': {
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

		var grid = me.getView().down('#WHR304_VW_grid_01');
		var store = grid.getStore();

		var excelTitle = '월근태집계[' + me.getView().down('#WHR304_VW_yymm').getValue() + ']';
		var excelFileName = '월근태집계 현황[' + me.getView().down('#WHR304_VW_yymm').getValue() + '].xlsx';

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
	 * 이벤트명 : onResize()
	 * 내용설명 : 화면크기조절
	 *-------------------------------------------------------------------------*/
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
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onClearTrigger: function (dv) {
		var me = this;
		var grid = dv.up('grid');
		var store = grid.getStore();

		switch (dv.itemId) {
			case 'WHR304_VW_tfTotalSearch': {
				dv.setValue('');
				store.clearFilter();
				break;
			}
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
	 * 이벤트명 : onReg()
	 * 내용설명 : 데이타 저장함수
	 *-------------------------------------------------------------------------*/
	onReg: function () {
		var me = this;

		me.onReg_01();
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg()
	 * 내용설명 : 개인별등록 저장
	 *-------------------------------------------------------------------------*/
	onReg_01: function () {
		var me = this;

		var grid = me.getView().down('#WHR304_VW_grid_01');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); // 수정여부 확인
		var removedRecords = store.getRemovedRecords(); // 삭제여부 확인

		var PAY_yymm = Ext.util.Format.date(me.getView().down('#WHR304_VW_yymm').getValue(), 'Ym');
		var FINISH_DAY = Ext.util.Format.date(me.getView().down('#getFINISH_DAY').getValue(), 'Ym');

		if (FINISH_DAY >= PAY_yymm) {
			showToast('알림', '마감일 이전 데이터는 변경할 수 없습니다.');
			return;
		}

		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			showToast('알림', '저장 할 내용이 없습니다.');
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var rec = store.getAt(i);

			if (rec.dirty) {
				rec.set('FACTORY_CODE', me.getView().down('#WHR304_VW_cboFactory').getValue());
				rec.set('PAY_TYPE_CODE', me.getView().down('#WHR304_VW_cboPayType').getValue());
				rec.set('JI_GROUP_CODE', me.getView().down('#WHR304_VW_cboJiGroup').getValue());
				rec.set('MDU_YM', me.getView().down('#WHR304_VW_yymm').getValue().replace("-", ""));
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IRU', 'IU');
				rec.set('MAX_DS_CODE', WHR304_MaxCd);
				rec.set('GUBUN', '0');
			}
		}
		store.sync({
			params: {
				FACTORY_CODE: me.getView().down('#WHR304_VW_cboFactory').getValue(),
				PAY_TYPE_CODE: me.getView().down('#WHR304_VW_cboPayType').getValue(),
				JI_GROUP_CODE: me.getView().down('#WHR304_VW_cboJiGroup').getValue(),
				OPMAN_CODE: gUserId,
				MAX_DS_CODE: WHR304_MaxCd,
				IRU: 'IU',
				GUBUN: '0'
			},
			success: function () {
				showToast('알림', '저장 하였습니다.');
				store.reload();
			},
			callback: function () {
				//				store.reload();
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView(obj)
	 * 내용설명 : 조회함수
	 *-------------------------------------------------------------------------*/
	onView: function () {
		var me = this;

		if (me.getView().down('#WHR304_VW_cboFactory').getValue() == null) {
			showToast('알림', '회사명을 선택하세요.');
			return;
		}

		me.onView01();

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView01(obj)
	 * 내용설명 : 직급조회
	 *-------------------------------------------------------------------------*/
	onView01: function () {
		var me = this;

		var grid = me.getView().down('#WHR304_VW_grid_01');
		var store = me.getViewModel().getStore('store_01');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR304_VW_cboFactory').getValue(),
				PAY_TYPE_CODE: (me.getView().down('#WHR304_VW_cboPayType').getValue()) ? me.getView().down('#WHR304_VW_cboPayType').getValue() : '',//me.getView().down('#WHR304_VW_cboPayType').getValue(),
				JI_GROUP_CODE: (me.getView().down('#WHR304_VW_cboJiGroup').getValue()) ? me.getView().down('#WHR304_VW_cboJiGroup').getValue() : '',//me.getView().down('#WHR304_VW_cboJiGroup').getValue(),
				SEARCH_ITEM_NAME: me.getView().down('#WHR304_VW_tfTotalSearch').getValue(),
				SALARY_MONTH: Ext.util.Format.date(me.getView().down('#WHR304_VW_yymm').getValue(), 'Ym')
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
			url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR304_01_HDSET',
			params: {
				FACTORY_CODE: me.getView().down('#WHR304_VW_cboFactory').getValue()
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
							xtype: 'checkcolumn',
							dataIndex: 'SELECT_FLAG',
							width: 50,
							text: replaceLocale('선택'),
							menuDisabled: true,
							sortable: false,
							headerCheckbox: true,
							exportable: false,
							locked: true,
							listeners: {
								beforecheckchange: 'onbeforecheckchange',
								headercheckchange: 'onHeaderCheckChange',
							}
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
						if (parseFloat(WHR304_MaxCd) < parseFloat(records[0 + i - 1].get('CODE'))) {
							WHR304_MaxCd = records[0 + i - 1].get('CODE');
						}

						vColumns.push(
							{
								xtype: 'numbercolumn',
								text: records[0 + i - 1].get('CODE_NAME'),
								sortable: true,
								menuDisabled: true,
								width: 100,
								dataIndex: 'DS' + records[0 + i - 1].get('CODE'),
								format: '0.0',
								editor: {
									xtype: 'numberfield',
									decimalPrecision: 1,
									selectOnFocus: true,
									hideTrigger: true,
									keyNavEnabled: false,
									mouseWheelEnabled: false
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

					var grid = me.getView().down('#WHR304_VW_grid_01');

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
	 * 이벤트명 : onKeyup_01(obj)
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onKeyup_01: function (field, event, eOpts) {
		var me = this;

		var grid = field.up('grid');
		var store = grid.getStore();
		var value = field.getValue();

		if (value == '') {
			field.getTrigger('clear').hide();
			me.filterStore(value, store);
			lastFilterValue = value;
		} else if (value && value !== lastFilterValue) {
			field.getTrigger('clear')[(value.length > 0) ? 'show' : 'hide']();
			me.filterStore(value, store);
			lastFilterValue = value;
		}
		buffer: 300
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onOpenWindow(obj)
	 * 내용설명 : 항목값 표시 호출 함수
	 *-------------------------------------------------------------------------*/
	onOpenWindow: function (c) {
		var me = this;

		if (c.itemId == 'WHR304_VW_tfDept') {
			var win;

			if (!win) {
				win = Ext.create({ xtype: 'FrmHR108_Window' });
				win.getController().onSetView(me, c.up('grid'), '');
			}
			win.show();
		}
	},


	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetAddrDept(obj)
	 * 내용설명 : 부서명 세팅
	 *-------------------------------------------------------------------------*/
	onSetAddrDept: function (cGrid, cName, deptCode, deptName) {
		var me = this;

		me.getView().down('#WHR304_VW_tfDept').setValue(deptName);

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetCombo_FactoryCode(obj)
	 * 내용설명 : 항목값 표시 호출 함수
	 *-------------------------------------------------------------------------*/
	onSetCombo_FactoryCode: function () {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_Factory');
		store.load({
			params: {
				CODE_ID1: '301' // 회사명 코드
			},
			callback: function (records, operation, success) {
				if (success) {

					me.getView().down('#WHR304_VW_cboFactory').setValue(gFactoryCode);

					me.onSetCombo_PayType();


				}
			}
		});
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : uLMonthPrevious(obj)
	 * 내용설명 : 전월
	 *-------------------------------------------------------------------------*/
	uLMonthPrevious: function () {
		var me = this;
		var strDate;
		//        var nYymm = Ext.getCmp("IMTW901_VM_yymm").getValue();

		var nYymm = me.getView().down('#WHR304_VW_yymm').getValue();

		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate)
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, -1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = (nDate.getFullYear()).toString();
		mm = (mm[1] ? mm : '0' + mm[0]);
		//        Ext.getCmp("IMTW901_VM_yymm").setValue(yyyy + '-' + mm);
		me.getView().down('#WHR304_VW_yymm').setValue(yyyy + '-' + mm);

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
		var nYymm = me.getView().down('#WHR304_VW_yymm').getValue();
		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate)
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, 1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = (nDate.getFullYear()).toString();
		mm = (mm[1] ? mm : '0' + mm[0]);
		//        Ext.getCmp("IMTW901_VM_yymm").setValue(yyyy + '-' + mm);
		me.getView().down('#WHR304_VW_yymm').setValue(yyyy + '-' + mm);

		this.onView();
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

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onbeforecheckchange(obj)
	 * 내용설명 :
	 *-------------------------------------------------------------------------*/
	onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
		var me = this;

		var grid = checkcolumn.view;
		var store = grid.getStore();
		var record = store.getAt(rowIndex);

		grid.getSelectionModel().select(rowIndex);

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

});