/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령처리 팝업2
 * 파  일  명 : WHR902_WIN02Controller.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.19
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 인사명령처리 팝업2 Controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR900.WHR902_WIN02Controller', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR902_WIN02',

	pCtrl: false, 		// 호출한 부모 컨트롤
	pLocation: false, 	// 호출한 부모에서 뿌려줄 곳
	pParam1: false, 	// 파라미터1 : 002 - 날짜 / 003 - 숫자
	pParam2: false, 	// 파라미터2 : 기존값

	init: function () {
		this.control(
			{
				'WHR902_WIN02': {

				},
				'WHR902_WIN02 button': {
					click: this.onBtnClick
				}
			}
		);
	},

	onKeyPress: function (field, event, options) {
		var me = this;

		switch (field.name) {
			case 'nf_RCD_NAME': {
				break;
			}
		}
	},

	onView: function () {
		var me = this;

		if (me.pParam1 == '002') {
			me.getView().down('#nf_RCD_NAME').setHidden(true);
			me.getView().down('#df_RCD_NAME').setHidden(false);

		} else if (me.pParam1 == '003') {
			me.getView().down('#df_RCD_NAME').setHidden(true);
			me.getView().down('#nf_RCD_NAME').setHidden(false);
		}
	},

	onSave: function (btn) {
		var me = this;

		var rs = '';
		var rsCode = '';

		if (me.pParam1 == '002') {
			rs = Ext.util.Format.date(me.getView().down('#df_RCD_NAME').getValue(), 'Y-m-d');
			//			rsCode = me.getView().down('#df_RCD_CODE');

		} else if (me.pParam1 == '003') {
			rs = me.getView().down('#nf_RCD_NAME').getValue();
		}

		records = {
			RCD_CODE: rsCode,
			RCD_NAME: rs
		}

		me.pCtrl.onSet_RCD02(me.pLocation, records);
		me.getView().close();
	},

	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'onSave': {
				me.onSave(btn);
				break;
			}
		}
	}
});