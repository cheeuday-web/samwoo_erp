/***************************************************************************
 * 프로그램명 : 인사급여>급여통제>인사급여 마감등록
 * 파  일  명 : WHR441_CT.js
 * 작  성  자 : 안재홍
 * 작  성  일 : 2020.01.06
 * 수정이력 
 *    1. 2020.01.06
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 인사급여 마감등록 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.MA.WMA600.WMA645_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WMA645_CT',

	vSelect: null,
	rSelect: 0,

	init: function () {
		this.control(
			{
				'WMA645_VW': {

				},
				'WMA645_VW button': {
					click: 'onBtnClick'
				}
			}
		);
		this.onInit();
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onInit()
	 * 내용설명 : 최초 화면 로드 처리
	 *-------------------------------------------------------------------------*/
	onInit: function () {
		var me = this;

		me.onView();
	},

	onReg: function (btn) {
		var me = this;
		console.log("--- onReg");
		var form = me.getView().down('#form_Main').getForm()
			, values = form.getFieldValues();

		if (form.isValid()) { // form 유효성 검사
			form.submit({
				url: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA645_01_IUD',
				params: {
					FACTORY_CODE: gFactoryCode,
					FINISH_YEARMONTH: me.getView().down('#getFINISH_YEARMONTH').getValue(),
					OPMAN_CODE: gUserId,
					IRU: 'IU'
				},
				success: function (fp, res) {

					showToast('알림', '저장 하였습니다.');
					me.onView();

				},
				failure: function (response, request) {
					Ext.Msg.alert('시스템', '마감년월을 설정하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				}
			});
		}
	},


	onView: function () {
		var me = this;

		me.onView_SetData();

	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView_SetData(obj)
	 * 내용설명 : 조회함수
	 *-------------------------------------------------------------------------*/
	onView_SetData: function () {
		var me = this;

		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode
			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length > 0) {
						me.getView().down('#form_Main').getForm().loadRecord(records[0]);
					}
				}

			}
		})
	},


	onBtnClick: function (btn) {
		var me = this;


		switch (btn.itemId) {

			case 'btn_ArrowLeft': {
				me.onArrowLeft(btn);
				break;
			}
			case 'btn_ArrowRight': {
				me.onArrowRight(btn);
				break;
			}

		}
	},
	onArrowLeft: function (btn) {
		var me = this;

		me.onSet_FinishDT_DATE('l');
	},
	onArrowRight: function (btn) {
		var me = this;

		me.onSet_FinishDT_DATE('r');
	},
	onSet_FinishDT_DATE: function (inr) {
		var me = this;

		var FINISHDT_DATE = me.getView().down('#getFINISH_YEARMONTH').getValue();
		if (inr == 'l') {
			FINISHDT_DATE.setMonth(FINISHDT_DATE.getMonth() - 1);
		} else if (inr == 'r') {
			FINISHDT_DATE.setMonth(FINISHDT_DATE.getMonth() + 1);
		}
		me.getView().down('#getFINISH_YEARMONTH').setValue(FINISHDT_DATE);

		me.onView();
	},
});