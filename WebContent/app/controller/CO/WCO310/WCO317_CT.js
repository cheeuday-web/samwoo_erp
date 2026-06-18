Ext.define('iPlusERP.controller.CO.WCO310.WCO317_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WCO317_CT',
    
    rSelect: 0,
	rSelectMaterial: '',
	
	init: function() {
		this.control(
			{
				'WCO317_VW': {

				},
				'WCO317_VW grid': {
//					itemdblclick: this.onItemdblClick
					select: this.onSelect
				},
				'WCO317_VW fieldset textfield': {
					keypress: this.onKeyPress
				},
				'WCO317_VW combo': {
					change: this.onChange
				},
				'WCO317_VW button': {
					click: 'onBtnClick' 
				}
			}
		);
		
		this.onSetCombo01(); // 품목계정
		this.onSetCombo02(); // 대분류

//		onSetCommonCombo(this, 'storeCombo_05', '122'); // 사용구분
//		onSetCommonCombo(this, 'storeCombo_12', '162'); // 계량구분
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
    
    onSelect: function(grid, record, index, eOpts) {
		var me = this;		

		if(grid.view.grid.config.itemId == 'grid_01'){
			me.rSelect = index;
			me.rSelectMaterial = record.get('MATERIAL_CODE');
			me.onDetailView(me.rSelectMaterial);
		}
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
	onDetailView: function(tMaterialCode) {
		var me = this;
		
		var grid = me.getView().down('#grid_02');
		var store = this.getViewModel().getStore('store_02');
		store.load({
			params: {
				MATERIAL_CODE: tMaterialCode
			},
			callback: function(records, op, success) {
				if (success) {
					
					grid.getView().refresh();
				}
			}
		});
	},
	onReg: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		var grid2 = me.getView().down('#grid_02');
		var store2 = grid2.getStore();
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		
		var modifiedRecords2 = store2.getModifiedRecords(); //수정여부 확인
		var removedRecords2 = store2.getRemovedRecords(); //삭제여부 확인    
		
		
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
			if(modifiedRecords2.length == 0 && removedRecords2.length == 0){   
				Ext.Msg.alert('알림', '변경된 내역이 없습니다.');  			
				return ;
			}
			else{
				me.onRegDetail();
			}
		}
		else{
			for (var i=0; i<store.getCount(); i++) {
				var record = store.getAt(i);

				if (record.dirty) {
					record.set('OPMAN_CODE', gUserId);
					record.set('IUD', 'IU');
				}
			}
			
			store.sync({
				success: function() {
					if(modifiedRecords2.length == 0 && removedRecords2.length == 0){   
						showToast('알림', '저장 하였습니다.');		
						return ;
					}
					else{
						me.onRegDetail();
					}
				}
			});
		}
		
		
	},
	onRegDetail: function(){
		var me = this;
		
		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();

//		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
//		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
//		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
//			return ;
//		}
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);

			if (record.dirty) {
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
			}
		});
	},
	onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_Move_WCO312_VW': { // 원재료마스터 바로가기
				me.onBtn_Move_WCO312_VW(btn);
				break;
			}
			case 'btn_LabelPrint': {
				me.onBtn_LabelPrint(btn); // 
				break;
			}
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtn_LabelPrint()
	 * 내용설명 : 라벨출력
	 *-------------------------------------------------------------------------*/
	onBtn_LabelPrint: function(btn) {
		var me = this;
		console.log('asdfsadfadsf');
		var grid = me.getView().down('#grid_01')
		var sm = grid.getSelectionModel().getSelection()[0];
		var store = grid.getStore();
		
		var url = reportUrl + 'CO/WCO300/WCO317_REPORT.jsp?';
		
		var w = window.open("", 'viewer');  
	    
	    var form = document.getElementById('printForm_WCO317');
	    form.action = url;
	    form.target = "viewer";
	    form.method = "post";

	    console.log(sm);
	    form.FACTORY_CODE.value = gFactoryCode;
	    form.MATERIAL_CODE.value = sm.get('MATERIAL_CODE');

	    form.submit();
	},	
	onBtn_Move_WCO312_VW: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];
		
		if (!sm) {
			Ext.Msg.alert('알림', '원재료를 선택하세요.');
			return;
		}
	
		me.onSetMove_WCO312(sm); // 원재료마스터 이동
	},
	
	onSetMove_WCO312: function(record) {
		var me = this;
		
		var tabPanel = Ext.getCmp('GroupWare');
		
		if(!tabPanel){ // 그럴일은 없지만 contentPanel에 없을 경우 에러방지를 위해 
			return;
		}
		
		var nViewExist = false,
			xType = 'WCO312_VW',
			tTitle = '원재료마스터 등록';
		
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
		
		me.onSetMove_WCO312(record);
	},
	
	onRenderer_QUANTIFY_METHOD: function(value) {
		var me = this;

		var store = this.getViewModel().getStore('storeCombo_12');		
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME_FULL');
			}
		}
	},

	onExcel: function(btn) {
		var me = this;
		
		var grid = me.getView().down('grid');
		var store = grid.getStore();
		
		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '원재료 계량정보',
				fileName: '원재료 계량정보.xlsx',
				includeSummary: true
			});
		}
	}
});