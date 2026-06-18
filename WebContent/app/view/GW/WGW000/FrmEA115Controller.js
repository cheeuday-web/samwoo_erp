/***************************************************************************
 * 프로그램명 : 그룹웨어 > 결재문서 현황 > 개인별 근태종합집계
 * 파  일  명 : FrmEA115Controller
 * 작  성  자 : 고혜미
 * 작  성  일 : 2006.02.24
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 개인별 근태종합집계 controller
 ***************************************************************************/
var FrmEA115_initLoad = false;
var FrmEA115_MaxCd = '00';

Ext.define('iPlusERP.controller.GW.W0000.FrmEA115Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.FrmEA115',

	vSelect: null,
	rSelect: 0,

	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control({
			FrmEA115: {
				boxready: 'onBoxReady',
			},
			'FrmEA115 #gridFrmEA115_01': {
				select: this.onSelect
			},
			'FrmEA115 #FrmEA115_Previous': {
				click: 'uLMonthPrevious'
			},
			'FrmEA115 #FrmEA115_Next': {
				click: 'uLMonthNext'
			}
		});
		FrmEA115_initLoad = false;
	},

	onBoxReady: function () {
		var me = this;
		var today = new Date();
		var base = new Date(today.getFullYear(), today.getMonth(), 1); // 이번달 1일

		// 21일 이상이면 다음달로
		if (today.getDate() >= 21) {
			base.setMonth(base.getMonth() + 1);
		}

		var yyyy = base.getFullYear();
		var mm = Ext.String.leftPad(base.getMonth() + 1, 2, '0'); // 01~12
		var yymm = yyyy + '-' + mm;

		me.getView().down('#FrmEA115_yymm').setValue(yymm);
		me.onHeaderSet();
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

		var grid = me.getView().down('#gridFrmEA115_01');
		var grid_02 = me.getView().down('#gridFrmEA115_02');
		var store_02 = grid_02.getStore();
		var grid_03 = me.getView().down('#gridFrmEA115_03');
		var store_03 = grid_03.getStore();
		var store = me.getViewModel().getStore('store_01');

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PAY_TYPE_CODE: '',
				JI_GROUP_CODE: '',
				SALARY_MONTH: Ext.util.Format.date(me.getView().down('#FrmEA115_yymm').getValue(), 'Ym'),
				SEARCH_NAME: gUserId,
				EMPLOYEE_NO: gUserId
			},
			callback: function (records, operation, success) {
				if (success) {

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

		var grid_01 = me.getView().down('#gridFrmEA115_01');
		var sm = grid_01.getSelectionModel().getSelection()[0];

		var grid_02 = me.getView().down('#gridFrmEA115_02');
		grid_02.store.sorters.clear();

		var store = grid_02.getStore();

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				SALARY_MONTH: Ext.util.Format.date(me.getView().down('#FrmEA115_yymm').getValue(), 'Ym'),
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

		var grid_01 = me.getView().down('#gridFrmEA115_01');
		var sm = grid_01.getSelectionModel().getSelection()[0];

		var grid_03 = me.getView().down('#gridFrmEA115_03');
		grid_03.store.sorters.clear();

		var store = grid_03.getStore();

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				SALARY_MONTH: Ext.util.Format.date(me.getView().down('#FrmEA115_yymm').getValue(), 'Y'),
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
				FACTORY_CODE: gFactoryCode
			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length == 0) {
						return;
					}

					var vColumns = [];

					for (var i = 1; i < records.length + 1; i++) {
						if (parseFloat(FrmEA115_MaxCd) < parseFloat(records[0 + i - 1].get('CODE'))) {
							FrmEA115_MaxCd = records[0 + i - 1].get('CODE');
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

					var grid = me.getView().down('#gridFrmEA115_01');

					grid.headerCt.insert(grid.columns.length, vColumns);
					grid.getView().refresh();
					me.onView();
					FrmEA115_initLoad = true;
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
		var nYymm = me.getView().down('#FrmEA115_yymm').getValue();

		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate)
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, -1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = (nDate.getFullYear()).toString();
		mm = (mm[1] ? mm : '0' + mm[0]);
		me.getView().down('#FrmEA115_yymm').setValue(yyyy + '-' + mm);

		this.onView();
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : uLMonthNext(obj)
	 * 내용설명 : 다음달
	 *-------------------------------------------------------------------------*/
	uLMonthNext: function () {
		var me = this;
		var strDate;
		var nYymm = me.getView().down('#FrmEA115_yymm').getValue();
		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate)
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, 1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = (nDate.getFullYear()).toString();
		mm = (mm[1] ? mm : '0' + mm[0]);
		me.getView().down('#FrmEA115_yymm').setValue(yyyy + '-' + mm);

		this.onView01();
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
	}
});