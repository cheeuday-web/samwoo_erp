/***************************************************************************
 * 프로그램명 : 생산관리 > 자산관리 > 자산등록
 * 파  일  명 : WPR152_WIN07_CT.js
 * 작  성  자 : 안재홍
 * 작  성  일 : 2020.03.04
 * 수정이력 
 *    1. 2020.03.04
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 인쇄 양식 선택 도움창 window controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR150.WPR152_WIN07_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR152_WIN07_CT',
	
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 뿌려줄 곳
    pSingleFlag: false, // 싱글선택유무
    pParam1: false, // 파라미터1
    pParam2: false, // 파라미터2
    
    gAct_Code1: '',
    gAct_Code2: '',
    rSlipNo: '',
    
	init: function() {
		this.control(
			{
				'WPR152_WIN07 button': {
					click: 'onBtnClick'
				}
			}
		);
		
	
	},
	
	onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'printDo': {
				me.onPrintDo(btn);
				break;
			}
			case 'printCancel': {
				me.onClose();
				break;
			}
		}
	},

	onPrintDo: function(btn) {
		var me = this;
		
//		var date = me.getView().down('#serchSlipDate').getValue();
//		me.pCtrl.onSet_Do(me.pLocation, me.pParam1, me.pParam2, date);
		
		var printFlag = me.getView().down('#cboPrintFlag').getValue()
		me.pCtrl.onPrintDo(printFlag);
		
		me.getView().close();
	},
	
	onClose: function() {
		var me = this;
		
		me.getView().close();
	}
});