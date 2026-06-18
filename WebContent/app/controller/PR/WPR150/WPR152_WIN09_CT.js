/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 중분류 도움화면
 * 파  일  명 : WPR152_WIN08_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 중분류 도움화면 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.PR.WPR150.WPR152_WIN09_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR152_WIN09_CT',
    
    rSelect: 0,
    rCloseFlag: '0',
    
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 뿌려줄 곳
    pSingleFlag: false, // 싱글선택유무
    pParam1: false, // 파라미터1 제품인지 자재인지
    pParam2: false, // 파라미터2 품목계정
    pParam3: false, // 파라미터3 통합검색 텍스트
    pParam4: false, // 파라미터4 품군여부
    pParam5: false, // 파라미터5 생산부서
    
	init: function() {
		this.control(
			{
				'WPR152_WIN09': {
					show: this.onShow
				},
				'WPR152_WIN09 grid checkcolumn': {
					beforecheckchange: this.onbeforecheckchange
				},
				'WPR152_WIN09 button': {
					click: this.onBtnClick
				},
				'WPR152_WIN09': {
					boxready: 'onBoxReady'
				},
				'WPR152_WIN09 textfield': {
					keydown : this.onKeyDown,
				},
			}
		);
	},
	
	onKeyDown: function(field, event, options) {
		var me = this;
		
		switch (field.itemId) {
			case 'tf_Search':{
				if (event.getKey() == event.ENTER) {
					 this.onView();
				} 
				break;
			}
		}
	},	
	
	onBoxReady: function(){
		var me= this;
		var grid = me.getView().down('#grid_01');
		me.getView().down('#onReg').setHidden(true);
		
	},
	
	onView_01: function(Code_Id1){
		var me = this;
		var store = this.getViewModel().getStore('store_01');
		var search = (me.getView().down('#tf_Search')) ? me.getView().down('#tf_Search').getValue() : '';
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				CODE_ID1: Code_Id1,
				SEARCH: search
			},
			callback: function(records, operation, success) {
				if (success) {
				}
			}
		});
	},
	
	onView: function() {
		var me = this;
		var CodeId = '901';
		var grid = me.getView().down('#grid_01');
		
		if(me.pLocation){
			switch (me.pLocation.dataIndex){
				case 'TITLE_NAME':
					CodeId = '901';
					break;					
			}
		}
		me.onView_01(CodeId);

	},
	
	onClose: function() {
		var me = this;
		
		me.getView().close();
	},
	
	onShow: function() {
		const me = this;
		
		this.getView().down('#tf_Search').focus();
	},
	
	onbeforecheckchange: function(checkcolumn, rowIndex, checked, eOpts) {
		const me = this,
			grid = checkcolumn.view;
		
		grid.getSelectionModel().select(rowIndex);
		
		if (checkcolumn.dataIndex != 'SELECT' 
			&& checkcolumn.dataIndex != 'DELETE') {
			return false;
		}
	},

	onBtnClick: function(btn) {
		const me = this;
		
		switch (btn.itemId) {
			case 'btn_Right': {
				me.onBtn_Right(btn);
				break;
			}
			case 'btn_DoubleRight': {
				me.onBtn_DoubleRight(btn);
				break;
			}
			case 'btn_Left': {
				me.onBtn_Left(btn);
				break;
			}
			case 'btn_DoubleLeft': {
				me.onBtn_DoubleLeft(btn);
				break;
			}
			case 'btn_Apply': {
				me.onBtn_Apply(btn);
				break;
			}
			case 'onClose': {
				me.onClose();
				break;
			}
		}
	},
	
	onBtn_Apply: function(btn) {
		var me = this;
		
		me.rCloseFlag = '1';
		
		var grid = btn.up('grid');
		var store = grid.getStore();
		
		var rec = me.pParam1;
		if(me.pLocation.name == 'TITLE_NAME'){
			rec.set('TITLE_NAME', record.get('CODE_NAME_FULL'));
			rec.set('TITLE_CODE', record.get('CODE_ID2'));	
		}
		
		me.pCtrl.onSet_Title(me.pLocation, store);
		me.getView().close();
	},
	
	onBtn_Right: function(btn) {
		var me = this;

		var isThare = false;
		
		var grid_01 = me.getView().down('#grid_01');
		var store_01 = grid_01.getStore();
		var sm = grid_01.getSelectionModel().getSelection()[0];
		
		var grid_02 = me.getView().down('#grid_02');
		var store_02 = grid_02.getStore();
		
		store_01.each(function(record) {
			if (record.get('SELECT')) {
				isThare = true;
			}
		});
		
		if (!isThare) {
			Ext.Msg.alert('알림', '데이터를 선택하세요.');
			return;
		}

		var records = [];
		store_01.each(function(record) {
			if (record.get('SELECT')) {
				record.set('SELECT', false);
				records.push(record.copy(null));
			}
		});
		store_02.add(records);
	},
	
	onBtn_DoubleRight: function(btn) {
		var me = this;
		
		var grid_01 = me.getView().down('#grid_01');
		var store_01 = grid_01.getStore();
		
		var grid_02 = me.getView().down('#grid_02');
		var store_02 = grid_02.getStore();
		
		var records = [];
		store_01.each(function(record) {
			records.push(record.copy(null));
		});
		store_02.add(records);
	},
	
	onBtn_Left: function(btn) {
		var me = this;
		
		var isThare = false;
		
		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		
		store.each(function(record) {
			if (record.get('DELETE')) {
				isThare = true;
			}
		});
		
		if (!isThare) {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return;
		}
		
		var records = [];
		store.each(function(record) {
			if (record.get('DELETE')) {
				record.set('DELETE', false);
				records.push(record);
			}
		});
		store.remove(records);
	},
	
	onBtn_DoubleLeft: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();
		
		if (store.getCount() == 0) {
			return;
		}
		
		var records = [];
		store.each(function(record) {
			record.set('DELETE', false);
			records.push(record);
		});
		store.remove(records);
	},

});