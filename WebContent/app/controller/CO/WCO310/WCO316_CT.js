Ext.define('iPlusERP.controller.CO.WCO310.WCO316_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WCO316_CT',
    
    rSelect: 0,
	rSelectMaterial: '',
	
	init: function() {
		this.control(
			{
				'WCO316_VW': {

				},
				'WCO316_VW grid': {
					itemdblclick: this.onItemdblClick
				},
				'WCO316_VW fieldset textfield': {
					keypress: this.onKeyPress
				},
				'WCO316_VW combo': {
					change: this.onChange
				},
				'WCO316_VW button': {
					click: this.onBtnClick 
				}
			}
		);
		
		this.onSetCombo01(); // 품목계정
		this.onSetCombo02(); // 대분류
		
//		onSetCommonCombo(this, 'storeCombo_05', '122'); // 사용구분
	},

	onKeyPress: function(field, event, options) {
		var me = this;
		
		if(event.getKey() == event.ENTER){
            this.onView();
        }
	},
	
	onChange: function(field, record) {
		var me = this;

    	var fValue = field.getValue();
		
		switch (field.itemId) {
			case 'combo_02': { // 대분류
				field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
				me.getView().down('#combo_03').setValue(null);
				me.getView().down('#combo_04').setValue(null);
				me.onSetCombo03(field.getValue());	
				break;
			}
			case 'combo_03': { // 중분류
				field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
				me.getView().down('#combo_04').setValue(null);
				me.onSetCombo04(me.getView().down('#combo_02').getValue(), field.getValue());
				break;
			}
			case 'tf_Search': { // 통합검색
		        if (fValue == '') {
		            field.getTrigger('clear').hide();
		            lastFilterValue = fValue;
		        } else if (fValue && fValue !== lastFilterValue) {
		            field.getTrigger('clear')[(fValue.length > 0) ? 'show' : 'hide']();
		            lastFilterValue = fValue;
		        } 
				break;
			}
			case 'combo_01':  // 품목계정
			case 'combo_04':  // 소분류
			case 'combo_05': { // 사용구분
				field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
				break;
			}
			
		}
	},
	
	onSetCombo01: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_01');
		store.load({
			params: {
				TAC_CODE: 'A0402',
				DR_CR_FLAG: '0'
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	onSetCombo02: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_02');
		store.load({
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	onSetCombo03: function(ITEM_KIND1) {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_03');
		store.load({
			params: {
				ITEM_KIND1: ITEM_KIND1
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	onSetCombo04: function(ITEM_KIND1, ITEM_KIND2) {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_04');
		store.load({
			params: {
				ITEM_KIND1: ITEM_KIND1,
				ITEM_KIND2: ITEM_KIND2
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	onClearTriggerClick: function(field) {
    	var me = this;
    	
    	field.setValue('');
    },
	
	onView: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				MATERIAL_FLAG: me.getView().down('#combo_01').getValue(),
				MATERIAL_CODE: '',
				MATERIAL_NAME: me.getView().down('#tf_Search').getValue(),
				MATERIAL_SPEC: '',
				ITEM_KIND1: (me.getView().down('#combo_02').getValue()) ? me.getView().down('#combo_02').getValue() : '',
				ITEM_KIND2: (me.getView().down('#combo_03').getValue()) ? me.getView().down('#combo_03').getValue() : '',
				ITEM_KIND3: (me.getView().down('#combo_04').getValue()) ? me.getView().down('#combo_04').getValue() : '',
				USE_FLAG: (me.getView().down('#combo_05').getValue()) ? me.getView().down('#combo_05').getValue() : '',
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					var record1 = store.findRecord('MATERIAL_CODE', me.rSelectMaterial);
					var record2 = store.findRecord('MATERIAL_NAME', me.rSelectMaterial, 0, true, true);
					var record = (record1) ? record1 : record2;
					if (record) {						
						me.rSelect = store.indexOf(record);
					} else {
						me.rSelect = 0;
					}
					
					grid.getView().refresh();
					grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
					grid.getView().focusRow(me.rSelect);
					grid.getSelectionModel().select(me.rSelect);
				}
			}
		});
	},
	
	onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_Move_WCO313_VW': { // 제품마스터 바로가기
				me.onBtn_Move_WCO313_VW(btn);
				break;
			}
		}
	},
	
	onBtn_Move_WCO313_VW: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];
		
		if (!sm) {
			Ext.Msg.alert('알림', '부재료를 선택하세요.');
			return;
		}
	
		me.onSetMove_WCO313(sm); // 제품마스터 이동
	},
	
	onSetMove_WCO313: function(record) {
		var me = this;
		
		var tabPanel = Ext.getCmp('GroupWare');
		
		if(!tabPanel){ // 그럴일은 없지만 contentPanel에 없을 경우 에러방지를 위해 
			return;
		}
		
		var nViewExist = false,
			xType = 'WCO313_VW',
			tTitle = '부재료마스터 등록';
		
		// 이전에 띄운 화면이면 이전화면 활성화
		tabPanel.items.each(function(c){
			if(c.id == xType)
			{
				Ext.suspendLayouts(false);	
				tabPanel.setActiveTab(c.id);		
				nViewExist = true;
				Ext.resumeLayouts(true);
			}
		});
		
		if(nViewExist == true) // 이전에 실행view이면 빠져나감 
		{
			document.title = document.title.split(' - ')[0] + ' - ' + tTitle;
			tabPanel.getActiveTab().down('#tf_Search').setValue(record.get('MATERIAL_CODE'));
			tabPanel.getActiveTab().down('#combo_01').setValue(me.getView().down('#combo_01').getValue());
			tabPanel.getActiveTab().down('#combo_02').setValue(me.getView().down('#combo_02').getValue());
			tabPanel.getActiveTab().down('#combo_03').setValue(me.getView().down('#combo_03').getValue());
			tabPanel.getActiveTab().down('#combo_04').setValue(me.getView().down('#combo_04').getValue());
			tabPanel.getActiveTab().down('#combo_05').setValue(me.getView().down('#combo_05').getValue());
			tabPanel.getActiveTab().getController().onView();
			return;
		}
		
		xType = Ext.create({
			title : tTitle,
			xtype: xType,
			id: xType
		});
		
		Ext.suspendLayouts(false);			
		tabPanel.add(xType).show();		// 호출한 view를 tabPanel에 추가
		tabPanel.setActiveTab(xType);	// 추가된 panel의 활성화처리 ==> 하지않으면 tab만 추가되고 이전 tab 앞으로 나오지 않음	
		Ext.resumeLayouts(true); 
		document.title = document.title.split(' - ')[0] + ' - ' + tTitle; // 브라우져 상단에 프로그램명을 보여줌	
		
		xType.down('#tf_Search').setValue(record.get('MATERIAL_CODE'));
		xType.down('#combo_01').setValue(me.getView().down('#combo_01').getValue());
		xType.down('#combo_02').setValue(me.getView().down('#combo_02').getValue());
		xType.down('#combo_03').setValue(me.getView().down('#combo_03').getValue());
		xType.down('#combo_04').setValue(me.getView().down('#combo_04').getValue());
		xType.down('#combo_05').setValue(me.getView().down('#combo_05').getValue());
		tabPanel.getActiveTab().getController().onView();
	},
	
	onItemdblClick: function(dv, record, item, index, e) {
		var me = this;
		
		me.onSetMove_WCO313(record);
	},
	
	onExcel: function() {
		var me = this;
		
		var grid = me.getView().down('grid');
		var store = grid.getStore();
		
		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '부재료현황',
				fileName: '부재료현황.xlsx',
				includeSummary: true
			});
		}
	}
});