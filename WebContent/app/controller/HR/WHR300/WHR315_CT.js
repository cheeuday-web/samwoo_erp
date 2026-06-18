Ext.define('iPlusERP.controller.HR.WHR300.WHR315_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WHR315_CT',
    
    vSelect: null,
	
	init: function() {
		this.control(
			{
				'WHR315_CT': {
					resize: this.onResize,
					afterrender: this.onAfterrender
				},
				'WHR315_VW #WHR315_VW_Previous': {
					click: 'uLMonthPrevious'
				},
				'WHR315_VW #WHR315_VW_Next': {
					click: 'uLMonthNext'
				},
				'WHR315_VW grid combobox' : {
		    		change : 'uLGridComboSelect',
		    	},
		    	'WHR315_VW combobox' : {
		    		change : 'onComboChange',
		    	},
			}
		);
		this.onInit();
	},
	
	onInit: function() {
		var me = this;
		
		me.onSetCombo_01(); // 회사코드
		onSetCommonCombo(this, 'cboStore_CHUL_GBN1', '256'); // 근무형태
		onSetCommonCombo(this, 'cboStore_CHUL_GBN2', '256'); // 근무형태
		onSetCommonCombo(this, 'cboStore_HD_GBN', '255'); // 휴일구분

	},
	
	onSetCombo_01: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_FACTORY');
		store.load({
			params: {
				CODE_ID1: '301' // 회사명 코드
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().down('#combo_01').setValue(gFactoryCode);
					me.onView();
				}
			}
		});
	},
	
	onResize: function(panel, width, height, oldWidth, oldHeight, eOpts) {

	},
	
	onAfterrender: function() {
		var me = this;
		
		me.onView();
	},

	onNew: function(){
		
	},
	
	onReg: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();
		
//		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
//		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
//		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
//		   Ext.Msg.alert('알림', '변경된 내역이 없습니다.');      
//		   return ;
//		}
		
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);
			var strIru = rec.get('IRU');
			
			if (rec.dirty == true || strIru == '') {
				rec.set('IRU', 'I');
			}
		}
		
		store.sync({
			params: {
				FACTORY_CODE: me.getView().down('#combo_01').getValue(),
				OPMAN_CODE: gUserId
			},
			success: function() {
				showToast('알림', '저장 하였습니다.');
			},
			callback: function() {
//				me.onReg2();
			}
		});
		me.onReg2();
	},
	
	onReg2: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
//		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
//		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
//		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
//		   Ext.Msg.alert('알림', '변경된 내역이 없습니다.');      
//		   return ;
//		}
		
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);
			var strIru = rec.get('IRU');
			
			if (rec.dirty == true || strIru == '') {
				rec.set('IRU', 'I');
			}
		}
		
		store.sync({
			params: {
				FACTORY_CODE: me.getView().down('#combo_01').getValue()
			},
			success: function() {
//				showToast('알림', '저장 하였습니다.');
			},
			callback: function() {
				me.onView();
			}
		});
	},
	
	onView : function(){
		var me = this;

		var store = this.getViewModel().getStore('store_01');
		
		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#combo_01').getValue()
			},
			callback: function(records, op, success) {
				if (success) {
					me.uLGetHdDate();
				}
			}
		});
	},
	
	uLGetHdDate : function(){
		var me = this;

		var nYymm = me.getView().down('#WHR315_VW_yymm').getValue();
		if(nYymm == null )
        {
            nYymm = "";
        }
        else
        {
            for(var i=0; i<nYymm.length; i++){ 
                nYymm = nYymm.replace("-",""); 
            }
        }
		
		var store = this.getViewModel().getStore('store_02');
		
		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#combo_01').getValue(),
				YYYYMM: nYymm
			},
			callback: function(records, op, success) {
				if (success) {
					var grid = me.getView().down('#grid_02');
					var record = grid.store.getAt(0);
					var iru = record.data['IRU'];
					if(iru == '') {
						me.getView().down('#WHR315_VW_RegGbn').setValue('<font  color="red">미저장</font>')
					}
					else {
						me.getView().down('#WHR315_VW_RegGbn').setValue('<font  color="blue">저장완료</font>')
					}
				}
			}
		});
	},
	onRenderer_storeCombo_01: function(value, meta, rec) {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_CHUL_GBN1');
		var record = store.findRecord('CODE_ID2', value);
		if (record) {
			value = record.get('CODE_NAME_FULL');
		}

		if (value == null || value == 'null') {
			value = '';
		}
		return value;
	},
	onRenderer_storeCombo_02: function(value, meta, rec) {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_CHUL_GBN2');
		var record = store.findRecord('CODE_ID2', value);
		if (record) {
			value = record.get('CODE_NAME_FULL');
		}

		if (value == null || value == 'null') {
			value = '';
		}
		return value;
	},	
	onRenderer_storeCombo_03: function(value, meta, rec) {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_HD_GBN');
		var record = store.findRecord('CODE_ID2', value);
		if (record) {
			value = record.get('CODE_NAME_FULL');
		}

		if (value == null || value == 'null') {
			value = '';
		}
		return value;
	},	
	
    uLMonthPrevious: function () {
    	var me = this;
        var strDate;
//        var nYymm = Ext.getCmp("IMTW901_VM_yymm").getValue();
        
        var nYymm = me.getView().down('#WHR315_VW_yymm').getValue();
        
        strDate = nYymm.substr(0,4) + '-' + nYymm.substr(5,2) + '-' + '01';
        var nDate = new Date(strDate)
        nDate = Ext.Date.add(nDate, Ext.Date.MONTH, -1);
        
        var mm = (nDate.getMonth()+1).toString(); //January is 0!
        var yyyy = (nDate.getFullYear()).toString();
        mm = (mm[1] ? mm : '0'+mm[0]);
//        Ext.getCmp("IMTW901_VM_yymm").setValue(yyyy + '-' + mm);
        me.getView().down('#WHR315_VW_yymm').setValue(yyyy + '-' + mm);
        
        this.onView();
    },
    
    uLMonthNext: function () {
    	var me = this;
        var strDate;
//        var nYymm = Ext.getCmp("IMTW901_VM_yymm").getValue();
        var nYymm = me.getView().down('#WHR315_VW_yymm').getValue();
        strDate = nYymm.substr(0,4) + '-' + nYymm.substr(5,2) + '-' + '01';
        var nDate = new Date(strDate)
        nDate = Ext.Date.add(nDate, Ext.Date.MONTH, 1);
        
        var mm = (nDate.getMonth()+1).toString(); //January is 0!
        var yyyy = (nDate.getFullYear()).toString();
        mm = (mm[1] ? mm : '0'+mm[0]);
//        Ext.getCmp("IMTW901_VM_yymm").setValue(yyyy + '-' + mm);
        me.getView().down('#WHR315_VW_yymm').setValue(yyyy + '-' + mm);
        
        this.onView();
    },
    /*
	함수명 : uLGridCbomSelect
	기능   : Grid Combo 선택시 이벤트 발생감지
	*/
	uLGridComboSelect : function(dv, newValue, oldValue, eOpts){
		
		var me = this;
		 
		if(dv.dataIndex == 'HD_GBN_CODE'){ //grid combo click	
			
			if(oldValue == null || oldValue == newValue){
				return;
			}
			
			var nGrid02 = me.getView().down('#grid_02');
			var sel_model = nGrid02.getSelectionModel();
			var records_02 = sel_model.getSelection()[0];
			
			var nGrid01 = me.getView().down('#grid_01');
			var store_01 = nGrid01.getStore();
			var records_01 = store_01.getRange();

			for (var i=0; i<records_01.length; i++) {
				var rec = records_01[i];

				if(rec.get('HD_CODE') == newValue){
					records_02.set('CHUL_GBN1', rec.get('CHUL_CODE1'));
					records_02.set('CHUL_GBN2', rec.get('CHUL_CODE2'));
					continue;
				}
			}
		}
		
	},
	
	onComboChange : function(dv, newValue, oldValue, eOpts){
		var me = this;
		
		switch(dv.itemId){
			case 'combo_01' : 
				me.onView();
				break;
		}
	}
	
});