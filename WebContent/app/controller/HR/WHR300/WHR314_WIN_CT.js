var lastFilterValue = "";

var pView;
var pCode;


Ext.define('iPlusERP.controller.HR.WHR300.WHR314_WIN_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WHR314_WIN_CT',

	init: function() {
		this.control(
			{
				'WHR314_WIN01': {
					show: this.onShow,
					afterrender: this.onAfterrender,
					setView : this.onSetView
				},
				'WHR314_WIN01 grid' : {
		    		edit : 'uLGridcellChange'
		    	},
//				,
//				'#tfFrmSY108_Window_01': {
//					specialkey: this.onKeyPress
//				}
				
			}
		);
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnClick(obj)
	 * 내용설명 : 버튼 호출 함수
	 *-------------------------------------------------------------------------*/
	onBtnClick : function(btn) {
		var me = this;
		var win = Ext.WindowManager.getActive();

		switch (btn.itemId) {

			case 'btnAllpy': {
				var param = this.getView().baseParams.ParmaFunc ;
		        this.fireEvent(param, this);
				break;
			}
			
		}
	},
	
	onSetView: function(view, code){
		var me = this;
		
		pView = view;
		me.onView(code);
		pCode = code;

	},
	onShow: function() {
		var me = this;
	
	},
	
	onAfterrender: function() {
		var me = this;
		me.onView();
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView(obj)
	 * 내용설명 : 데이타 조회 함수
	 *-------------------------------------------------------------------------*/
	onView: function(Code) {
		var me = this;

		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				FACTORY_CODE : gFactoryCode
			},
			callback: function(records, operation, success) {
				if (success) {

				}
			}
		});
	},
    
	/*-------------------------------------------------------------------------
	 * 이벤트명 : uLGridcellChange(obj)
	 * 내용설명 : 시간입력시 유효성체크
	 *-------------------------------------------------------------------------*/		
	uLGridcellChange : function(grid, e, opts) {
		var me = this;
		
		var nGrid01 = me.getView().down('#grid_01');
		var sel_model = nGrid01.getSelectionModel();
		var record = sel_model.getSelection()[0];
		
		var TimeHHMM;
		var TimeHH;
		var TimeMM;
		
		if(e.field == 'WG_FROM' || e.field == 'WG_TO'){
			if(e.field == 'WG_FROM'){
				TimeHHMM = record.get("WG_FROM");
	
				if(me.LfnisNumber(TimeHHMM) == false){
					record.set("WG_FROM", "");
				}
				
				if(TimeHHMM.length != 4 && TimeHHMM != ''){
					showToast('알림', '출근시간정보가 올바르지 않습니다!');
					record.set("WG_FROM", "");
					return;
				}
	
				TimeHH = TimeHHMM.substr(0,2);
				TimeMM = TimeHHMM.substr(2,2);
	
				if(parseFloat(TimeHH) > 23) {
					showToast('알림', '출근시간정보가 올바르지 않습니다!');
					record.set("WG_FROM", "");
					return;
				}
				if(parseFloat(TimeMM) > 59) {
					showToast('알림', '출근시간정보가 올바르지 않습니다!');
					record.set("WG_FROM", "");
					return;
				}
				WHR314_KmFTime = TimeHHMM;
			}
			
			if(e.field == 'WG_TO'){
				TimeHHMM = record.get("WG_TO");
				
				if(me.LfnisNumber(TimeHHMM) == false){
					record.set("WG_TO", "");
				}
				
				if(TimeHHMM.length != 4 && TimeHHMM != ''){
					showToast('알림', '퇴근시간정보가 올바르지 않습니다!');
					record.set("WG_TO", "");
					return;
				}
	
				TimeHH = TimeHHMM.substr(0,2);
				TimeMM = TimeHHMM.substr(2,2);
	
				if(parseFloat(TimeHH) > 23) {
					showToast('알림', '퇴근시간정보가 올바르지 않습니다!');
					record.set("WG_TO", "");
					return;
				}
				if(parseFloat(TimeMM) > 59) {
					showToast('알림', '퇴근시간정보가 올바르지 않습니다!');
					record.set("WG_TO", "");
					return;
				}
				WHR314_KmTTime = TimeHHMM;
			}
		}
	},
	
	LfnisNumber: function(s) {
		  s += ''; // 문자열로 변환
		  s = s.replace(/^\s*|\s*$/g, ''); // 좌우 공백 제거
		  if (s == '' || isNaN(s)) return false;
		  return true;
	},
});