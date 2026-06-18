/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>월별근태집계
 * 파  일  명 : WHR328_CT.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2020.02.11
 * 수정이력 
 *    1. 2020.01.14
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 월별근태현황 controller
 ***************************************************************************/
var WHR308_initLoad = false;
var WHR328_MaxCd = '00';

Ext.define('iPlusERP.controller.HR.WHR300.WHR328_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR328_CT',

	vSelect: null,
	rSelect: 0,

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control(
			{

				'WHR328_VW': {
					boxready: 'onBoxReady',
				},
				'WHR328_VW #WHR328_VW_grid_01': {
					select: this.onSelect
				},
				'WHR328_VW #WHR328_VW_Previous': {
					click: 'uLMonthPrevious'
				},
				'WHR328_VW #WHR328_VW_Next': {
					click: 'uLMonthNext'
				},
				'WHR328_VW combobox': {
					change: 'onComboChange',
				},
				'WHR328_VW fieldcontainer textfield': {
					specialkey: 'uLTextspecialkey',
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
		me.getView().down('#WHR328_VW_cboFactory').setValue(gFactoryCode);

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

		var today = new Date();
		var base = new Date(today.getFullYear(), today.getMonth(), 1); // 이번달 1일

		// 21일 이상이면 다음달로
		if (today.getDate() >= 21) {
			base.setMonth(base.getMonth() + 1);
		}

		var yyyy = base.getFullYear();
		var mm = Ext.String.leftPad(base.getMonth() + 1, 2, '0'); // 01~12
		var yymm = yyyy + '-' + mm;

		me.getView().down('#WHR328_VW_yymm').setValue(yymm);

		me.onHeaderSet();
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onComboChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onComboChange: function (dv, newValue, oldValue, eOpts) {
		var me = this;

		switch (dv.itemId) {
			case 'WHR328_VW_cboFactory': {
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

		var grid = me.getView().down('#WHR328_VW_grid_01');
		var store = grid.getStore();

		var excelTitle = '월근태집계[' + me.getView().down('#WHR328_VW_yymm').getValue() + ']';
		var excelFileName = '월근태집계 현황[' + me.getView().down('#WHR328_VW_yymm').getValue() + '].xlsx';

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

		switch (dv.itemId) {
			case 'WHR328_VW_tfTotalSearch': {
				dv.setValue('');
				me.onView();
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
	 * 이벤트명 : onView(obj)
	 * 내용설명 : 조회함수
	 *-------------------------------------------------------------------------*/
	onView: function () {
		var me = this;

		if (me.getView().down('#WHR328_VW_cboFactory').getValue() == null) {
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

		var grid = me.getView().down('#WHR328_VW_grid_01');
		var grid_02 = me.getView().down('#WHR328_VW_grid_02');
		var store_02 = grid_02.getStore();
		var grid_03 = me.getView().down('#WHR328_VW_grid_03');
		var store_03 = grid_03.getStore();
		var store = me.getViewModel().getStore('store_01');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR328_VW_cboFactory').getValue(),
				PAY_TYPE_CODE: (me.getView().down('#WHR328_VW_cboPayType').getValue()) ? me.getView().down('#WHR328_VW_cboPayType').getValue() : '',//me.getView().down('#WHR308_VW_cboPayType').getValue(),
				JI_GROUP_CODE: (me.getView().down('#WHR328_VW_cboJiGroup').getValue()) ? me.getView().down('#WHR328_VW_cboJiGroup').getValue() : '',//me.getView().down('#WHR308_VW_cboJiGroup').getValue(),
				SALARY_MONTH: Ext.util.Format.date(me.getView().down('#WHR328_VW_yymm').getValue(), 'Ym'),
				SEARCH_NAME: me.getView().down('#WHR328_VW_tfTotalSearch').getValue(),
				EMPLOYEE_NO: gUserId
			},
			callback: function (records, operation, success) {
				if (success) {
					//					me.grid.getView().refresh();

					if (records.length == 0) {
						store_02.removeAll();
						store_02.clearData();
						store_03.removeAll();
						store_03.clearData();
						return;
					} else if (records.length == 1) {
						grid.getSelectionModel().select(0);
					} else {
						grid.getSelectionModel().select(me.rSelect);
					}

					grid.getView().focusRow(me.rSelect);

				}
			}
		});

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView02(obj)
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onView02: function () {

		var me = this;

		var grid_01 = me.getView().down('#WHR328_VW_grid_01');
		var sm = grid_01.getSelectionModel().getSelection()[0];

		var grid_02 = me.getView().down('#WHR328_VW_grid_02');
		grid_02.store.sorters.clear();

		var store = grid_02.getStore();

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR328_VW_cboFactory').getValue(),
				SALARY_MONTH: Ext.util.Format.date(me.getView().down('#WHR328_VW_yymm').getValue(), 'Ym'),
				EMPLOYEENM: sm.get('EMPLOYEE_NO'),
			},
			callback: function (records, op, success) {
				if (success) {
					grid_02.getView().refresh();
				}
			}
		});

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView02(obj)
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onView03: function () {

		var me = this;

		var grid_01 = me.getView().down('#WHR328_VW_grid_01');
		var sm = grid_01.getSelectionModel().getSelection()[0];

		var grid_03 = me.getView().down('#WHR328_VW_grid_03');
		grid_03.store.sorters.clear();

		var store = grid_03.getStore();

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WHR328_VW_cboFactory').getValue(),
				SALARY_MONTH: Ext.util.Format.date(me.getView().down('#WHR328_VW_yymm').getValue(), 'Y'),
				EMPLOYEENM: sm.get('EMPLOYEE_NO'),
			},
			callback: function (records, op, success) {
				if (success) {
					grid_03.getView().refresh();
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
			url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR328_01_HDSET',
			params: {
				FACTORY_CODE: me.getView().down('#WHR328_VW_cboFactory').getValue()
			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length == 0) {
						return;
					}

					var vColumns = [];

					for (var i = 1; i < records.length + 1; i++) {
						if (parseFloat(WHR328_MaxCd) < parseFloat(records[0 + i - 1].get('CODE'))) {
							WHR328_MaxCd = records[0 + i - 1].get('CODE');
						}

						vColumns.push(
							{
								xtype: 'numbercolumn',
								text: records[0 + i - 1].get('CODE_NAME'),
								align: 'center',
								sortable: true,
								menuDisabled: true,
								width: 80,
								dataIndex: 'DS' + records[0 + i - 1].get('CODE'),
								format: '0.0',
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

					var grid = me.getView().down('#WHR328_VW_grid_01');

					grid.headerCt.insert(grid.columns.length, vColumns);
					grid.getView().refresh();
					me.onView();
					WHR308_initLoad = true;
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

		var nYymm = me.getView().down('#WHR328_VW_yymm').getValue();

		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate)
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, -1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = (nDate.getFullYear()).toString();
		mm = (mm[1] ? mm : '0' + mm[0]);
		//        Ext.getCmp("IMTW901_VM_yymm").setValue(yyyy + '-' + mm);
		me.getView().down('#WHR328_VW_yymm').setValue(yyyy + '-' + mm);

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
		var nYymm = me.getView().down('#WHR328_VW_yymm').getValue();
		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate)
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, 1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = (nDate.getFullYear()).toString();
		mm = (mm[1] ? mm : '0' + mm[0]);
		//        Ext.getCmp("IMTW901_VM_yymm").setValue(yyyy + '-' + mm);
		me.getView().down('#WHR328_VW_yymm').setValue(yyyy + '-' + mm);

		this.onView01();
	},

	uLTextspecialkey: function (obj, e, eOpts) {
		if (
			e.getKey() == e.ENTER &&
			obj.config.xtype == 'textfield' &&
			obj.id == 'WHR328_VW_tfTotalSearch'
		) {
			this.onView();
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSelect(obj)
	 * 내용설명 : 메인 클릭시 디테일 조회 이벤트
	 *-------------------------------------------------------------------------*/
	onSelect: function (rowModel, record, index, eOpts) {
		var me = this;

		me.rSelect = index;

		me.onView02();
		me.onView03();
	},

	onrendererPictuerColumn: function (value, meta, rec) {
		var me = this;

		var imageGubun = rec.get('EMP_IMAGE_GUBUN');
		var empNo = rec.get('EMPLOYEE_NO').trim();

		var date = new Date();
		var dateMsec = date.getTime();

		value =
			'<img class="setUserImage" src="' +
			Ext.manifest.imageUrl +
			'userImage/' +
			empNo +
			'.jpg' + // /com/common/window/jvFrmCO101_Window_IUD 파일에서 확장자를 .jpg로 지정
			'?' +
			dateMsec +
			'" width="50" height="50" onError=this.src="resources/images/user.png" />';

		return value;
	},

	// 통합검색 관련
	onchange: function (field, nValue, oValue) {
		var me = this;

		switch (field.itemId) {
			case 'WHR328_VW_tfTotalSearch': {
				var grid = me.getView().down('#WHR328_VW_grid_01');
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