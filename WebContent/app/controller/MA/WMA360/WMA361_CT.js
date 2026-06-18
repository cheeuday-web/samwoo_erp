Ext.define('iPlusERP.controller.MA.WMA360.WMA361_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WMA361_CT',
    rSelect: 0,
    isThere: true,
    rSelectRecord : false,
    rCustCode : false,
    rCustCode_01 : false,
    
	init: function() {
		this.control(
			{
				'WMA361_VW': {
					
				},
				'WMA361_VW fieldset textfield': {
					change: this.onChange
				},
				'WMA361_VW #grid_01': {
					edit: this.onEdit,
					beforeedit: this.onBeforeEdit,
					select : this.onSelect
				},
				
				'WMA361_VW grid checkcolumn ': {
					beforecheckchange : this.onbeforecheckchange
				},
				'WMA361_VW button': {
					click: 'onBtnClick'
				},
				'WMA361_VW grid textfield': {
					keydown: this.onKeydown_Grid
				},
				'WMA361_VW textfield ': {
					keyup : this.onKeyUp
				},
				'WMA361_VW #grid_02': {
					itemdblclick : this.onitemdblclick
				},
				'WMA361_VW #grid_03': {
					itemdblclick : this.onitemdblclick
				},				
				'WMA361_VW #grid_02 checkcolumn': {
					beforecheckchange: this.onBeforeCheckChange,
					checkchange: this.onCheckChange
				},				
			}
		);
		
		this.onInit();
	},
	
	onCheckChange: function(checkcolumn, rowIndex, checked, record, e, eOpts) {
		var me = this;
		
		var grid = checkcolumn.view;
		var store = grid.getStore();
		var record = store.getAt(rowIndex);
		var isThere = false;
		grid.getSelectionModel().select(rowIndex);
		
		for (var i=0; i<store.getCount(); i++){

			var record = store.getAt(i);
			
			if (record.get('CHECK_FLAG')) {
				isThere = true;
			}
		}
		if(!isThere){
			me.rCustCode = '';
		}
	},	
	
	onBeforeCheckChange: function(checkcolumn, rowIndex, checked, record, e, eOpts) {
		var me = this;

		console.log(me.rCustCode);
		console.log(record.get('CUSTOMER_CODE'));
		
		if (me.rCustCode) {
			if (me.rCustCode != record.get('CUSTOMER_CODE')) {
				Ext.MessageBox.show({
					title:'알림',
					msg: '여러 거래처를 선택할 수 없습니다. <br>선택하신 거래처로 변경할까요?',
					buttons: Ext.Msg.YESNO,
					icon: Ext.MessageBox.WARNING, 
					buttonText:{ 
						yes: '예(Y)', 
						no: '아니요(N)' 
					},
					fn: function(btn){
						if (btn == 'yes') {
							var grid = checkcolumn.view;
							var store = grid.getStore();

							me.onNew();
							
							me.rCustCode = record.get('CUSTOMER_CODE')
							
							record.set('CHECK_FLAG', true);
							store.each(function (record, index) {
								if (rowIndex != index) {
									record.set('CHECK_FLAG', false);
								}
							});
							grid.getSelectionModel().select(rowIndex);

							var outStore = me.getViewModel().getStore('store_03');
							if (outStore.getCount() > 0) {
								outStore.removeAll();
								outStore.clearData();
							}
						}
					}
				});
				return false;
			}
		} 
	},

	//*******************************************************
	//* 대상을 더블클릭 하여 적용시킨다
	//*******************************************************
	onitemdblclick: function(view, record, item, index, e, eOpts ) {
		var me = this;
		var selectGrid = me.getView().down('#grid_02');
		var selectStore = selectGrid.getStore();
		var outGrid = me.getView().down('#grid_03');
		var outStore = outGrid.getStore();
		var form = me.getView().down('#form_Main').getForm();
		var selectRecrods = [];

		var cRecord = record.copy(null);
		
		//하단 매입전표처리대상 적용 삭제기능
		if(view.grid.ownerGrid.itemId == 'grid_03'){
			if(me.getView().down('#tf_MainNo').getValue() == ''){
				outStore.remove(record);
			}
			return;		
		}
		//더블클릭시 출고번호가 존재할경우 그리드를 클리어한다.
		if(view.grid.ownerGrid.itemId == 'grid_02'){
			
			if (form.findField('INPUT_VC_NO').getValue() != '') {			
				
				if (outStore.getCount() > 0) {
					me.getView().down('#tf_MainNo').setValue(null);
					outStore.removeAll();
					outStore.clearData();
				}
			}
		}
		
		console.log('더블클릭');
		if (form.findField('INPUT_VC_NO').getValue() != '') {			
			if (outStore.getCount() > 0) {
				
				me.onNew();
				console.log('매입전표번호있음');

//				cRecord.set('FAKE_INPUT_NO', '');
//				cRecord.set('FAKE_INPUT_SEQNO', 0);
//				cRecord.set('FAKE_INPUT_DATE', Ext.util.Format.date( me.getView().down('#df_FAKE_INPUT_DATE').getValue(), 'Ymd'));
//				cRecord.set('IUD', 'IU');
//				cRecord.set('OPMAN_CODE', gUserId);
//				cRecord.set('SCM_CONFIRM_FLAG', '0');
//				cRecord.set('SYSTEM_LOT_NO', '');
//				cRecord.set('VIEW_LOT_NO', '');
//				cRecord.set('FAKE_INPUT_QTY', record.get('ENABLE_QTY'));
//				cRecord.set('FAKE_INPUT_AMOUNT', record.get('ENABLE_QTY') * record.get('FAKE_INPUT_UPRICE'));
				selectRecrods.push(cRecord);
				
				me.rSelectKey = false;
				form.loadRecord(selectRecrods[0]);
				form.findField('FAKE_INPUT_DATE').setValue(getServerDateSync());
				outStore.add(selectRecrods);				
				
			}
		}else{
			if (me.rCustCode) {
				
				console.log('매입전표번호없음');
				console.log(me.rCustCode);
				console.log(record.get('CUSTOMER_CODE'));
				
				if (me.rCustCode != record.get('CUSTOMER_CODE')) {
					
					console.log("구매처가 다르다");

					Ext.MessageBox.show({
						title:'알림',
						msg: '여러 거래처를 선택할 수 없습니다. <br>선택하신 거래처로 변경할까요?',
						buttons: Ext.Msg.YESNO,
						icon: Ext.MessageBox.WARNING, 
						buttonText:{ 
							yes: '예(Y)', 
							no: '아니요(N)' 
						},
						fn: function(btn){
							if (btn == 'yes') {
								
								me.rCustCode = record.get('CUSTOMER_CODE');

								me.onNew();
								//적용대상 추가
								if (outStore.getCount() > 0) {
									outStore.removeAll();
									outStore.clearData();

//									cRecord.set('FAKE_INPUT_NO', '');
//									cRecord.set('FAKE_INPUT_SEQNO', 0);
//									cRecord.set('FAKE_INPUT_DATE', Ext.util.Format.date( me.getView().down('#df_FAKE_INPUT_DATE').getValue(), 'Ymd'));
//									cRecord.set('IUD', 'IU');
//									cRecord.set('OPMAN_CODE', gUserId);
//									cRecord.set('SCM_CONFIRM_FLAG', '0');
//									cRecord.set('SYSTEM_LOT_NO', '');
//									cRecord.set('VIEW_LOT_NO', '');
//									cRecord.set('FAKE_INPUT_QTY', record.get('ENABLE_QTY'));
//									cRecord.set('FAKE_INPUT_AMOUNT', record.get('ENABLE_QTY') * record.get('FAKE_INPUT_UPRICE'));
									selectRecrods.push(cRecord);
									
								}else{

//									cRecord.set('FAKE_INPUT_NO', '');
//									cRecord.set('FAKE_INPUT_SEQNO', 0);
//									cRecord.set('FAKE_INPUT_DATE', Ext.util.Format.date( me.getView().down('#df_FAKE_INPUT_DATE').getValue(), 'Ymd'));
//									cRecord.set('IUD', 'IU');
//									cRecord.set('OPMAN_CODE', gUserId);
//									cRecord.set('SCM_CONFIRM_FLAG', '0');
//									cRecord.set('SYSTEM_LOT_NO', '');
//									cRecord.set('VIEW_LOT_NO', '');
//									cRecord.set('FAKE_INPUT_QTY', record.get('ENABLE_QTY'));
//									cRecord.set('FAKE_INPUT_AMOUNT', record.get('ENABLE_QTY') * record.get('FAKE_INPUT_UPRICE'));
									selectRecrods.push(cRecord);	
								}
								
								me.rSelectKey = false;
								form.loadRecord(selectRecrods[0]);
								form.findField('ACC_DATE').setValue(getServerDateSync());
								form.findField('JIC_DATE').setValue(getServerDateSync());
								outStore.add(selectRecrods);
							}
							
						}
					});
					
				}else{
					console.log('거래처코드 없음');
					console.log(me.rCustCode);
					
					me.rCustCode = record.get('CUSTOMER_CODE');
					
					
//					cRecord.set('FAKE_INPUT_NO', '');
//					cRecord.set('FAKE_INPUT_SEQNO', 0);
//					cRecord.set('FAKE_INPUT_DATE', Ext.util.Format.date( me.getView().down('#df_FAKE_INPUT_DATE').getValue(), 'Ymd'));
//					cRecord.set('IUD', 'IU');
//					cRecord.set('OPMAN_CODE', gUserId);
//					cRecord.set('SCM_CONFIRM_FLAG', '0');
//					cRecord.set('SYSTEM_LOT_NO', '');
//					cRecord.set('VIEW_LOT_NO', '');
//					cRecord.set('FAKE_INPUT_QTY', record.get('ENABLE_QTY'));
//					cRecord.set('FAKE_INPUT_AMOUNT', record.get('ENABLE_QTY') * record.get('FAKE_INPUT_UPRICE'));
					selectRecrods.push(cRecord);
					
					me.rSelectKey = false;
					form.loadRecord(selectRecrods[0]);
					form.findField('ACC_DATE').setValue(getServerDateSync());
					form.findField('JIC_DATE').setValue(getServerDateSync());
					outStore.add(selectRecrods);
				}
			}else{
				me.rCustCode = record.get('CUSTOMER_CODE');
				
//				cRecord.set('FAKE_INPUT_NO', '');
//				cRecord.set('FAKE_INPUT_SEQNO', 0);
//				cRecord.set('FAKE_INPUT_DATE', Ext.util.Format.date( me.getView().down('#df_FAKE_INPUT_DATE').getValue(), 'Ymd'));
//				cRecord.set('IUD', 'IU');
//				cRecord.set('OPMAN_CODE', gUserId);
//				cRecord.set('SCM_CONFIRM_FLAG', '0');
//				cRecord.set('SYSTEM_LOT_NO', '');
//				cRecord.set('VIEW_LOT_NO', '');
//				cRecord.set('FAKE_INPUT_QTY', record.get('ENABLE_QTY'));
//				cRecord.set('FAKE_INPUT_AMOUNT', record.get('ENABLE_QTY') * record.get('FAKE_INPUT_UPRICE'));
				selectRecrods.push(cRecord);
				
				me.rSelectKey = false;
				form.loadRecord(selectRecrods[0]);
				form.findField('ACC_DATE').setValue(getServerDateSync());
				form.findField('JIC_DATE').setValue(getServerDateSync());
				outStore.add(selectRecrods);
			}
		}
	},	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onKeyUp()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onKeyUp: function(field, event, eOpts) {
		var me = this;

		if(event.getKey() == event.ENTER){

			switch (field.itemId){
				case 'tfSallerName':
					var win;
					if (!win) {
						win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
						win.getController().pCtrl = me;
						win.getController().pLocation = field;	// field(=textfield전체)를 위치를 win창에 보내기
						win.getController().pParam1 = field.getValue();
						win.getController().pParam2 = '';
//						win.down('#tf_Search').setValue( field.getValue() );
						win.getController().onView();
					}
					win.show();
					
					break;
				case 'tf_Search' :
					
					me.onView();
					break;
			}
		}
	},	

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSelect()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/		
	onSelect : function(grid, record, index, eOpts) {
		var me = this;
		
		me.getView().down('#form_Main').reset(); // 세부정보 폼 초기화
		var form = me.getView().down('#form_Main');
		
		if(grid.view.ownerCt.itemId == 'grid_01'){
			me.rSelect = index;
			me.rSelectRecord = record;
		
//			form.getForm().loadRecord(record);
			
			var Customer_Code = record.get('CUSTOMER_CODE');
			me.onView_02(Customer_Code);			
		}

	},		
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onClearTrigger_Grid()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onClearTrigger_Grid: function(field) {
		var me = this;
		
		var grid = field.up('grid');
		var sm = grid.getSelectionModel().getSelection()[0];
		
		switch (field.dataIndex) {
			case 'CUSTOMER_NAME': {
				field.setValue('');
				sm.set('CUSTOMER_CODE', '');
				sm.set('CUSTOMER_NAME', '');
				break;
			}
			case 'WAREHOUSE_NAME': {
				field.setValue('');
				sm.set('WAREHOUSE_CODE', '');
				sm.set('WAREHOUSE_NAME', '');
				break;
			}
		}
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onKeydown_Grid()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onKeydown_Grid: function(field, event) {
		var me = this;
		
		console.log('asdfasdfasdf');
		
		var grid = field.up('grid');
		var sm = grid.getSelectionModel().getSelection()[0];
		
		switch (field.dataIndex) {
			case 'CUSTOMER_NAME': {				
				if (event.getKey() == '13' && field.getValue().length > 0) {
					var win;
					if (!win) {
						win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
						win.getController().pCtrl = me;
						win.getController().pLocation = grid;
						win.getController().pParam1 = field.getValue();
						win.getController().pParam2 = '';
						win.getController().onView();
						win.on("close", function() {
							if (win.getController().rCloseFlag != '1') {
								me.onClearTrigger_Grid(field);
							} 
						});
					}
					win.show();
				}
				break;
			}
			case 'WAREHOUSE_NAME': {
				if (event.getKey() == '13' && field.getValue().length > 0) {
					var win;
				
					if (!win) {
						win = Ext.create('iPlusERP.view.CO.WCO100.WCO104_WIN01');
//						win.getController().pCtrl = me;
//						win.getController().pLocation = grid;
//						win.getController().pParam1 = field.getValue();
//						win.getController().pParam2 = '';
//						win.getController().onView();	
//						win.on("close", function() {
//							if (win.getController().rCloseFlag != '1') {
//								me.onClearTrigger_Grid(field);
//							} 
//						});
						win.getController().pCtrl = me;
						win.getController().pLocation = grid;
						win.getController().pSingleFlag = '1';
						win.getController().pParam1 = field.getValue();
						win.getController().pParam2 = '';
						win.getController().onView();	
						
					}
					win.show();
				}
				break;
			}
			
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnClick()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onBtnClick: function(btn) {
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
			case 'btn_Jeonpyo': {
				if (!me.getView().down('#tf_MainNo').getValue()) {
					Ext.Msg.alert('알림','저장 후 가능합니다.');
					return;
				} else {
					var TaxbillNo = me.getView().down('#tf_MainNo').getValue(); 
					var Sales_CD = me.getView().down('#tf_CustCode').getValue();
					var Sales_NM = me.getView().down('#tf_CustName').getValue();
					var Sales_Sup = me.getView().down('#nf_InputAmount').getValue();
					var Sales_Vat = me.getView().down('#nf_TaxAmount').getValue();
					var AccDate = Ext.util.Format.date(me.getView().down('#df_AccDate').getValue(), 'Ymd');
					var JicDate = Ext.util.Format.date(me.getView().down('#df_JicDate').getValue(), 'Ymd');
					
					var BussinessNo	= me.getView().down('#tf_BusinessNo').getValue();
					console.log(Sales_Sup);
					console.log(Sales_Vat);
					console.log(AccDate);
					console.log(JicDate);
					
					var win;		
					if (!win) {
						win = Ext.create('iPlusERP.view.MA.WMA360.WMA361_WIN01');
						win.getController().pCtrl = me;
						win.getController().pLocation = btn.up('grid');
						win.getController().pSingleFlag = '';
						win.getController().pParam1 = '';
						win.getController().pParam2 = '';
						win.getController().pTaxbill_No = TaxbillNo;
						win.getController().pSales_CD = Sales_CD;
						win.getController().pSales_NM = Sales_NM;
						win.getController().pSales_Sup = Sales_Sup;
						win.getController().pSales_Vat = Sales_Vat;
						win.getController().pSales_Dept = gDeptCode;
						win.getController().pAccDate = AccDate;
						win.getController().pJicDate = JicDate;
						win.getController().pBussinessNo = BussinessNo;
						
					}
					win.show();
					
					win.getController().onSetValue();
				}
				break;
			}
			case 'btn_MoveOutPlan': {
				me.onBtn_MoveOutPlan(btn);
				break;
			}

		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtn_MoveOutPlan()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onBtn_MoveOutPlan: function (btn) {
		var me = this;
		
		var isThere = false;
		var nInputAmt = 0;
		var nInputVatAmt = 0;
		
		var selectGrid = me.getView().down('#grid_02');
		var selectStore = selectGrid.getStore();

		var outGrid = me.getView().down('#grid_03');
		var outStore = outGrid.getStore();
		if(outStore.getCount() > 0 ){
			outStore.removeAll();
			outStore.clearData();			
		}


		var form = me.getView().down('#form_Main').getForm();

		var selectRecrods = [];
		
		console.log(selectStore.getCount());
		for (var i=0; i<selectStore.getCount(); i++){

//			var cRecord = selectStore.getAt(i);
			var record = selectStore.getAt(i);
			var cRecord = record.copy(null);
			
			
			if (record.get('CHECK_FLAG')) {
				isThere = true;
				
				
				nInputAmt = nInputAmt + record.get('INPUT_AMOUNT');
				nInputVatAmt = nInputVatAmt + record.get('INPUT_VAT_AMT');
				
				cRecord.set('INPUT_VC_NO', '');
				cRecord.set('INPUT_VC_SEQNO', 0);
				cRecord.set('IUD', 'IU');
				selectRecrods.push(cRecord);
				
			}
		}
		
		if (!isThere) {
			Ext.Msg.alert('알림', '매입전표처리 대상을 선택하세요.');
			return;
		}

		if (form.findField('INPUT_VC_NO').getValue() != '') {			
			if (outStore.getCount() > 0) {
				outStore.removeAll();
				outStore.clearData();
			}
		}	
		me.rSelectKey = false;
		form.loadRecord(selectRecrods[0]);
		
		me.rCustCode = selectRecrods[0].get('CUSTOMER_CODE');
		
		console.log(me.rCustCode);
		
		form.findField('INPUT_AMOUNT').setValue(nInputAmt);
		
		form.findField('SETTLE_AMOUNT').setValue(0);
		form.findField('ACC_DATE').setValue(getServerDateSync());
		form.findField('JIC_DATE').setValue(getServerDateSync());
		outStore.add(selectRecrods);
		

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onArrowLeft()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onArrowLeft: function(btn) {
		var me = this;
		
		me.onSet_WorkDT_DATE('l');
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onArrowRight()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onArrowRight: function(btn) {
		var me = this;
		
		me.onSet_WorkDT_DATE('r');
	},		
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSet_WorkDT_DATE()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/		
	onSet_WorkDT_DATE: function(inr) {
		var me = this;
		
		var WORKDT_DATE = me.getView().down('#df_Search_Month').getValue();
		if (inr == 'l') {
			WORKDT_DATE.setMonth(WORKDT_DATE.getMonth()-1);
		} else if (inr == 'r') {
			WORKDT_DATE.setMonth(WORKDT_DATE.getMonth()+1);
		} 
		me.getView().down('#df_Search_Month').setValue(WORKDT_DATE);
		
		me.onView();
	},		
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onbeforecheckchange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onbeforecheckchange: function(checkcolumn, rowIndex, checked, record, e, eOpts) {
		var me = this;
		var grid = checkcolumn.view;
		grid.getSelectionModel().select(rowIndex);
		
//		var grid = me.getView().down('#grid_01');
//		var sm = grid.getSelectionModel().getSelection()[0];
		
		if (checkcolumn.dataIndex == 'INPUT_VC_FLAG') {
			if (record.get('DONT_DELETE_FLAG')) {
				return false;
			}
		}
//		if( sm.get('INPUT_FLAG') == '1' ){
//			console.log('INPUT_FLAG true');
//			showToast('알림','입고등록된 품목은 수정이 불가능합니다.');
//			return false;
//		}else if( sm.get('INSPECT_FLAG') == '1' ){
//			showToast('알림','수입검사가 등록된 품목은 수정이 불가능합니다.');
//			return false;
//		}else{
//			return true;
//		}

	},
		
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBeforeEdit()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/		
	onBeforeEdit: function(editor, context, eOpts) {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];

		
		if( sm.get('INPUT_FLAG') == '1' ){
			showToast('알림','입고등록된 품목은 수정이 불가능합니다.');
			return false;
		}else if( sm.get('INSPECT_FLAG') == '1' ){
			showToast('알림','수입검사가 등록된 품목은 수정이 불가능합니다.');
			return false;
		}else{
			return true;
		}
		
	},	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onInit(obj)
	 * 내용설명 : 초기값 설정
	 *-------------------------------------------------------------------------*/
	onInit: function() {
		var me = this;
		
		me.onSet_BeginValue();
//		me.onSetCombo_Factory();
//		me.onSetCombo_InputRegType();
//		me.getView().down('#tfCustChargeName').setValue(gBaseName);
	
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSet_BeginValue()
	 * 내용설명 : 신규
	 *-------------------------------------------------------------------------*/
	onSet_BeginValue: function() {
		
		var me = this;
		
		var form = me.getView().down('#form_Main');
		
		// 폼의 최초 세팅값을 다시 설정함.
		var fields = form.getForm().getFields().items;
		Ext.each(fields, function(field){
			field.beginValue = field.originalValue;
			field.dirtyCls = 'fieldDirtyCls01';
		});
		
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onNew(obj)
	 * 내용설명 : 신규
	 *-------------------------------------------------------------------------*/
	onNew: function() {
		var me = this;
		var form = me.getView().down('#form_Main');
		
		// 폼의 최초 세팅값을 다시 설정함.
		var fields = form.getForm().getFields().items;
		Ext.each(fields, function(field){
		    field.originalValue = field.beginValue;
		});
		form.reset(); // 세부정보 폼 초기화
//		me.getView().down('#form_Main').reset(); // 세부정보 폼 초기화
		me.getView().down('#tf_MainNo').setValue('');
		me.getView().down('#df_AccDate').setValue(Ext.util.Format.date(getServerDateSync(), 'Y-m-d'));
		me.getView().down('#df_JicDate').setValue(Ext.util.Format.date(getServerDateSync(), 'Y-m-d'));
		me.rCustCode = '';
		
		var store = me.getViewModel().getStore('store_03');

		store.removeAll();
		store.clearData();

		
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetCombo_Factory(obj)
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onSetCombo_Factory: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_Factory');
		store.load({
			params: {
				CODE_ID1: '301' // 사업장 코드
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().down('#cboFactory').setValue(gFactoryCode)
				}
			}
		});
	},	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetCombo_InputRegType(obj)
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onSetCombo_InputRegType: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_InputRegType');
		store.load({
			params: {
				CODE_ID1: '126',
			},
			callback: function(records, operation, success) {
				if (success) {
					
					me.getView().down('#cboInputRegType').setValue(records[0].get('CODE_ID2'))
					
				}
			}
		});
	},


	/*-------------------------------------------------------------------------
	 * 이벤트명 : onOpenWindow()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onOpenWindow: function(field) {
		var me = this;
		
		switch(field.itemId){
			
			case 'tf_MainNo' :
				var win = Ext.create('Ext.window.Window', {
					title: '매입전표처리현황',
					width: '80%',
					height: '80%',
					closeToolText: '닫기',
					layout: 'fit',
					modal: true,
					resizable: false,
					scrollable: true,	
					monitorResize: true,
					items: [
						{
							xtype: 'WMA362_VW'
						}
					]
				});
				win.show();
				win.down('commonToolbar2').setHidden(true);
//				win.down('#btn_Move_WMA301').up('fieldcontainer').setHidden(true);
//				win.down('WMA362_VW').down('#cboFactory').setValue(gFactoryCode);
//				win.down('WMA362_VW').down('#cboFactory').setReadOnly(true);
				win.down('WMA362_VW').getController().onView();

				win.down('#grid_01').on('itemdblclick', function (view, record, item, index, e, eOpts) {
					me.rSelectKey = record.get('FACTORY_CODE') + '/' + record.get('INPUT_VC_NO');
					
					me.onView_Main(record.get('INPUT_VC_NO'));
					me.onView_Detail(record.get('INPUT_VC_NO'));

					win.close();
				});
				break;
			
			case 'tfSallerName' :
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;	// field(=textfield전체)를 위치를 win창에 보내기
					win.getController().pParam1 = field.getValue();
					win.getController().pParam2 = '';
//					win.down('#tf_Search').setValue( field.getValue() );
					win.getController().onView();
				}
				win.show();
				
				break;	
			


		}
//		if(c.itemId == 'tfSallerName'){
//			var win;
//			if (!win) {
//				win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
//				win.getController().pCtrl = me;
//				win.getController().pLocation = c;	// field(=textfield전체)를 위치를 win창에 보내기
//				win.getController().pParam1 = '';
//				win.getController().pParam2 = '';
//				win.getController().onView();
//			}
//			win.show();
//		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetValue()
	 * 내용설명 : 공통코드 받는 방식
	 *-------------------------------------------------------------------------*/	
	onSetValue: function(ct, rec, Code,Location){
		var me = this;
		switch(Location.itemId){

			case 'tfUseName' :
				me.getView().down('#tfUseName').setValue(rec.get('CODE_NAME_FULL'));
				me.getView().down('#tfUseCode').setValue(rec.get('CODE_ID2'));
				break;
		}		
		
		switch(Location.dataIndex){
			case 'USE_NAME':	
				var sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0];
				sm.set('USE_CODE', rec.get('CODE_ID2'));
				sm.set('USE_NAME', rec.get('CODE_NAME_FULL'));		
				break;

		}
		
		ct.getView().close();
	},	

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSet_CUSTOMER()
	 * 내용설명 : 구매처 선택후 세팅
	 *-------------------------------------------------------------------------*/		
	onSet_CUSTOMER: function(location, record) {	// 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
		var me = this;
		console.log(location.xtype);
		if (location.xtype == 'textfield') {
			
			if(location.itemId == 'tfSallerName') {
				
				me.getView().down('#tfSallerCode').setValue(record.get('CUSTOMER_CODE').trim());
				me.getView().down('#tfSallerName').setValue(record.get('CUSTOMER_NAME').trim());					
			}
			
		}else if(location.xtype == 'gridpanel'){

			var sm = location.getSelectionModel().getSelection()[0];
			sm.set('CUSTOMER_CODE', record.get('CUSTOMER_CODE'));
			sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
		
		}

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSet_Warehouse()
	 * 내용설명 : 창고 팝업 후 세팅
	 *-------------------------------------------------------------------------*/	
	onSet_WORK_Single: function(pRocation, record, Param) {
		var me = this;
		
		console.log(Param);
		
		if(pRocation.xtype !='textfield') {
			if(Param == 'Location'){
				var sm = pRocation.getSelectionModel().getSelection()[0];
				sm.set('WL_CODE', record.get('WL_CODE'));
				sm.set('WL_NAME', record.get('WL_NAME'));
			}else if(Param == 'WareHouse'){
				var sm = pRocation.getSelectionModel().getSelection()[0];
				sm.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));
				sm.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME'));				
			}
	
			
		}else{

			var store = me.getView().down('#gird_01').getStore();
			for (var i=0; i<store.getCount(); i++) {
				var rec = store.getAt(i);
				rec.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE').trim());
				rec.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME').trim());
			}
			
		}

	},	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView()
	 * 내용설명 : 조회
	 *-------------------------------------------------------------------------*/
	onView: function() {
		var me = this;
		
		me.onView_01();

	},		
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView_01()
	 * 내용설명 : 조회
	 *-------------------------------------------------------------------------*/
	onView_01: function() {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = this.getViewModel().getStore('store_01');
		var store_01 = this.getViewModel().getStore('store_02');
		
		var FACTORY_CODE 		= gFactoryCode;
		var INPUT_VC_MONTH		= Ext.util.Format.date( me.getView().down('#df_Search_Month').getValue(), 'Ym');
		var INPUT_CUSTOMER_CODE	= (me.getView().down('#tfSallerCode').getValue() != '') ? me.getView().down('#tfSallerCode').getValue() : '';

		store.load({
			params: {
				FACTORY_CODE 		: 	FACTORY_CODE,
				INPUT_VC_MONTH		:	INPUT_VC_MONTH,
				INPUT_CUSTOMER_CODE	:	INPUT_CUSTOMER_CODE,
				OPMAN_CODE 			: 	gUserId
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						store_01.removeAll();
						store_01.clearData();
						return;
					}else{
						
					}
					
					var record = store.findRecord('CUSTOMER_CODE', me.rCustCode);
					
					if (record) {						
						me.rSelect = store.indexOf(record);
					} else {
						me.rSelect = 0;
					}
					
					grid.getSelectionModel().select(me.rSelect);
					
				}else{
					
				}
				
			}
		});
	},		
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView_02()
	 * 내용설명 : 조회
	 *-------------------------------------------------------------------------*/
	onView_02: function(Customer_Code) {
		var me = this;
		var grid = me.getView().down('#grid_02');
		var store = this.getViewModel().getStore('store_02');
		
		var FACTORY_CODE 		= gFactoryCode;
		var INPUT_VC_MONTH		= Ext.util.Format.date( me.getView().down('#df_Search_Month').getValue(), 'Ym');
//		var INPUT_CUSTOMER_CODE	= Customer_Code
		var INPUT_CUSTOMER_CODE	= me.getView().down('#tfSallerCode').getValue();
		
		store.load({
			params: {
				FACTORY_CODE 		: 	FACTORY_CODE,
				INPUT_VC_MONTH		:	INPUT_VC_MONTH,
				INPUT_CUSTOMER_CODE	: 	INPUT_CUSTOMER_CODE,
				OPMAN_CODE 			: 	gUserId
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
						
					}else{
						
					}

				}else{
					
				}
				
			}
		});
	},	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView_02()
	 * 내용설명 : 조회
	 *-------------------------------------------------------------------------*/
	onView_Detail: function(strInputVcNo) {
		var me = this;
		var grid = me.getView().down('#grid_03');
		var store = this.getViewModel().getStore('store_03');
		
		console.log(strInputVcNo);
		var FACTORY_CODE 		= gFactoryCode;
		var INPUT_VC_NO			= strInputVcNo;
		console.log(INPUT_VC_NO);
		store.load({
			params: {
				FACTORY_CODE	: 	FACTORY_CODE,
				INPUT_VC_NO		:	INPUT_VC_NO
		
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}


				}else{
					
				}
				
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView_02()
	 * 내용설명 : 조회
	 *-------------------------------------------------------------------------*/
	onView_Main: function(strInputVcNo) {
		var me = this;
		var store = this.getViewModel().getStore('store_04');
		
		var FACTORY_CODE 		= gFactoryCode;
		var INPUT_VC_NO			= strInputVcNo;

		store.load({
			params: {
				FACTORY_CODE	: 	FACTORY_CODE,
				INPUT_VC_NO		:	INPUT_VC_NO
		
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					var form = me.getView().down('#form_Main').getForm();
					form.loadRecord(records[0]);

				}else{
					
				}
				
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onRenderer()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onRenderer: function(value, meta, record) {
		var me = this;
		
		var searchString = me.getView().down('#tf_Search').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
	},
	strMarkRedPlus: function(search, subject) {
		if (regExp_escape(search)) {
			return subject; 
		}		
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
    },
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onEdit()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onEdit: function(editor, context, eOpts) {
		var me = this;
		if (context.grid.itemId == 'grid_01') {
			
			if(context.record.get('INPUT_VC_FLAG') == '0'){
				
				if (context.field == 'ORDER_QTY' || context.field == 'ORDER_UPRICE') {
					var qty = context.record.get('ORDER_QTY');
					var old_qty = context.record.get('OLD_ORDER_QTY');
					var uprice = context.record.get('ORDER_UPRICE');
					
					context.record.set('ORDER_AMOUNT',qty * uprice)
					
					context.record.set('CHA_QTY',old_qty - qty)
					
				}else if(context.field == 'INPUT_QTY' || context.field == 'INPUT_UPRICE') {
					var qty = context.record.get('INPUT_QTY');
					var old_qty = context.record.get('OLD_INPUT_QTY');
					var uprice = context.record.get('INPUT_UPRICE');
					context.record.set('INPUT_AMOUNT',qty * uprice)
					context.record.set('CHA_QTY',old_qty - qty)
					
				}
				context.record.set('CHECK_FLAG', '1');
			}else{
				showToast('알림','매입전계산서가 발행된 건입니다.<br>변경할 수 없습니다.');
				return ;
			}

			
		}
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onRegCheck()
	 * 내용설명 : 저장시 유효성 검사
	 *-------------------------------------------------------------------------*/	
	onRegCheck : function() {
		//유효성 검사
		var me = this;
		var chkCnt = 0;
		
		var grid = me.getView().down('#grid_03');
		var store = grid.getStore();
		
		console.log(me.getView().down('#tf_MainNo').getValue());
		
		if( me.getView().down('#tf_MainNo').getValue() != '') {
			showToast('알림','매입처리 삭제 후 저장 하시기 바랍니다.');
			isThere = false;
			return;
		}	
		
//		for (var i=0; i < store.getCount(); i++) {
//		
//			var record = store.getAt(i);
//			
//			if( record.get('CHECK_FLAG') == true) {
//				if( record.get('INPUT_QTY') == 0) {
//					showToast('알림','입고 수량이 0입니다.');
//					onCellEditFocus2(i, 'INPUT_QTY', grid);
//					isThere = false;
//					
//					return;
//				}
//				
//				if( record.get('WAREHOUSE_NAME') == '') {
//					showToast('알림','입고창고를 선택하세요.');
//					onCellEditFocus2(i, 'WAREHOUSE_NAME', grid);
//					isThere = false;
//					return;
//				}
//				if( record.get('WL_NAME') == '') {
//					showToast('알림','LOCATION을 선택하세요.');
//					onCellEditFocus2(i, 'WL_NAME', grid);
//					isThere = false;
//					return;
//				}				
//				
//				chkCnt++;
//			}
//		}
		
//		if(chkCnt == 0){
//			isThere = false;
//			showToast('알림','처리할 입고건을 선택하여 주십시요.');
//			return;
//		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReg()
	 * 내용설명 : 저장
	 *-------------------------------------------------------------------------*/
	onReg: function() {
		var me = this;
		
		var mainNo = me.getView().down('#tf_MainNo').getValue();
		var VC_DATE = Ext.util.Format.date(me.getView().down('#df_AccDate').getValue(), 'Ymd');
		
		//유효성검사
		isThere = true;
		me.onRegCheck();
		if(!isThere){
			return;
		}

		//신규저장이 아닌경우
		if(mainNo != ''){
			
			me.onDataReg(regOrderNo);
		}
		
		//신규저장인 경우
		if(mainNo == ''){
			// 신규번호 생성한다
			var store = Ext.getStore('common.store_Function');
			store.load({
				url: Ext.manifest.api_url + '/com/common/jvStoreMax_MainNo',
				params: {
					TABLE : 'TMA601',
		        	 MAIN_COLUMN : 'INPUT_VC_NO',
		        	 DATE : VC_DATE
				},
				callback: function(records, op, success) {
					if (success) {
						mainNo = records[0].get('INPUT_VC_NO');
						me.getView().down('#tf_MainNo').setValue(mainNo);

						me.rSelect = 0
						me.onDataReg(mainNo);
						
					}else{
						Ext.Msg.alert('시스템', '발주등록이 불가능합니다.<br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
						return;
					}
				}
			});
		}
	},	

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onDataReg()
	 * 내용설명 : Detail 저장
	 *-------------------------------------------------------------------------*/
	onDataReg : function(MAIN_NO){

		var me = this;

		var form = me.getView().down('#form_Main').getForm(),
		values = form.getFieldValues();

		//var VcReqDate = Ext.util.Format.date(getServerDateSync(), 'Ymd')
		var VcReqDate = Ext.util.Format.date(me.getView().down('#df_AccDate').getValue(), 'Ymd')

		var grid = me.getView().down('#grid_03');
		var store = grid.getStore();
		
		var grid_01 = me.getView().down('#grid_02');
		var store_01 = grid_01.getStore();
		
//		console.log(me.getView().down('#df_AccDate'));
		console.log(VcReqDate);
		
		if(store.getCount() == 0){
			showToast('알림', '저장내용이 없습니다.');
			return;
		}
		if(form.isValid()) {

			//메인저장
			form.submit({
				url: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA361_01_IUD',
				params: {
					FACTORY_CODE 	: gFactoryCode,
					INPUT_VC_NO 	: MAIN_NO,
					VC_REQ_DATE		: VcReqDate,
					ACCOUNT_DATE 	: Ext.util.Format.date(me.getView().down('#df_AccDate').getValue(),'Ymd'),
					EXPDT_DATE 		: Ext.util.Format.date(me.getView().down('#df_JicDate').getValue(),'Ymd'),
					CUSTOMER_CODE   : Ext.util.Format.date(me.getView().down('#tf_CustCode').getValue(),'Ymd'),
					DEPT_CODE 		: gDeptCode,
					OPMAN_CODE 		: gUserId,
					IUD: 'IU'
				},
				
				waitMsg: '매입전표처리 저장중...',
				success: function(fp, res) {

					//메인저장 성공후 디테일 저장하기
					var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
					if(modifiedRecords.length == 0 &&  MAIN_NO == ''){ 
						console.log('수정내역이 없습니다.!!');
						showToast('알림', '수정내역이 없습니다.');
						return ;
					}
					console.log('store.getCount() : ' + store.getCount());
					
					for (var i=0; i<store.getCount(); i++) {
						var record = store.getAt(i);
						
						record.set('FACTORY_CODE', gFactoryCode);
						record.set('INPUT_VC_NO', MAIN_NO); //INPUT_VC_NO
						record.set('INPUT_VC_SEQNO', i+1); //INPUT_VC_SEQNO
						record.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
						record.set('INPUT_UPRICE', record.get('INPUT_UPRICE'));
						record.set('INPUT_QTY', record.get('INPUT_QTY'));
						record.set('INPUT_AMOUNT', record.get('INPUT_AMOUNT'));
						record.set('OUTPUT_QTY', 0); 		//OUTPUT_QTY
						record.set('CLOSING_FLAG', '0'); 	//CLOSING_FLAG
						record.set('OUTPUT_FLAG', ''); 	//OUTPUT_FLAG
						record.set('ORDER_NO', '');		//ORDER_NO
						record.set('ORDER_SEQNO', '');		//ORDER_SEQNO
						record.set('MINUS_FLAG', ''); 	//MINUS_FLAG
						record.set('USE_CODE', ''); 	//USE_CODE
						record.set('SETTLE_VAT_PRICE', 0); 		//SETTLE_VAT_PRICE
						record.set('WONGA_CNFRM_YYMM', ''); 	//WONGA_CNFRM_YYMM
						record.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));		//WAREHOUSE_CODE
						record.set('BIGO', '');		//BIGO
						record.set('DRAWING_NO', ''); 	//DRAWING_NO
						record.set('INPUT_NO', record.get('INPUT_NO')); //INPUT_NO
						record.set('INPUT_SEQNO', record.get('INPUT_SEQNO')); //INPUT_SEQNO
						record.set('PAY_PLAN_DATE', ''); //PAY_PLAN_DATE
						record.set('OPMAN_CODE', gUserId);
						record.set('IUD', 'IU');
						
					}

					store.sync({
						success: function() {
							console.log('store.getCount(): ' + store.getCount());
							if(store.getCount() == 0 ){
								
								me.getView().down('#form_Main').reset(); // 세부정보 폼 초기화
								me.getView().down('#tf_MainNo').setValue('');
								me.getView().down('#df_AccDate').setValue(Ext.util.Format.date(getServerDateSync(), 'Y-m-d'));
								me.getView().down('#df_JicDate').setValue(Ext.util.Format.date(getServerDateSync(), 'Y-m-d')); 
								
							}else{
								console.log('tma602 저장완료!');
							}
						},
						callback: function() {
							
						}
					});

					showToast('알림', '저장 하였습니다.');
//					store.reload();
					store_01.reload();
					
				},
				failure: function(response, request) {
					Ext.Msg.alert('시스템', '매입전표처리 등록 중 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
					return;
				}
			});	
		}else{
			console.log('form.isValid() = false');
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onDelete()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onDelete: function() {
		var me = this;
		var isThare = false;
		
		var grid = me.getView().down('#grid_03');
		var store = grid.getStore(); 
		
		var i = 1;
		
		isThere = true;
		
//		if (!isThere) {
//			showToast('알림', '전표처리 삭제후 삭제를 진행하시기 바랍니다.');
//			return;
//		}
		
		console.log(me.getView().down('#tf_Main_SlipFlag').getValue());
		
		if (me.getView().down('#tf_Main_SlipFlag').getValue() == '1') {
			showToast('알림', '전표처리  취소후 삭제를 진행하시기 바랍니다.');
			return;
		}
		
		//실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
		store.each(function(record) {
			
			record.set('FACTORY_CODE', gFactoryCode);
			record.set('INPUT_VC_NO', me.getView().down('#tf_MainNo').getValue()); //INPUT_VC_NO
			record.set('INPUT_VC_SEQNO', record.get('INPUT_VC_SEQNO')); //INPUT_VC_SEQNO
			record.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
			record.set('INPUT_UPRICE', record.get('INPUT_UPRICE'));
			record.set('INPUT_QTY', record.get('INPUT_QTY'));
			record.set('INPUT_AMOUNT', record.get('INPUT_AMOUNT'));
			record.set('OUTPUT_QTY', 0); 		//OUTPUT_QTY
			record.set('CLOSING_FLAG', '0'); 	//CLOSING_FLAG
			record.set('OUTPUT_FLAG', ''); 	//OUTPUT_FLAG
			record.set('ORDER_NO', '');		//ORDER_NO
			record.set('ORDER_SEQNO', '');		//ORDER_SEQNO
			record.set('MINUS_FLAG', ''); 	//MINUS_FLAG
			record.set('USE_CODE', ''); 	//USE_CODE
			record.set('SETTLE_VAT_PRICE', 0); 		//SETTLE_VAT_PRICE
			record.set('WONGA_CNFRM_YYMM', ''); 	//WONGA_CNFRM_YYMM
			record.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));		//WAREHOUSE_CODE
			record.set('BIGO', '');		//BIGO
			record.set('DRAWING_NO', ''); 	//DRAWING_NO
			record.set('INPUT_NO', record.get('INPUT_NO')); //INPUT_NO
			record.set('INPUT_SEQNO', record.get('INPUT_SEQNO')); //INPUT_SEQNO
			record.set('PAY_PLAN_DATE', ''); //PAY_PLAN_DATE
			record.set('OPMAN_CODE', gUserId);
			record.set('IUD', 'D');
			
			store.remove(record);	
			i++;
		});		
		store.sync({
			params: {
				IRU : 'D'
			},
			success: function() {
				showToast('알림', '매입전표를 삭제하였습니다.');
				return;
			},
			callback: function() {
				store.reload();
				store_01.reload();
				me.getView().down('#form_Main').reset(); // 세부정보 폼 초기화
				return;
			}
		});
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onClearTrigger()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onClearTrigger: function(field) {
    	var me = this;
    	
    	var grid = field.up('grid');
    	
		switch (field.itemId) {
			case 'tfSallerName': { 

		    	field.setValue('');
		    	me.getView().down('#tfSallerName').setValue('');
		    	me.getView().down('#tfSallerCode').setValue('');
		    	field.getTrigger('clear').hide();

				break;
			}
		}
    },
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	    
	onChange: function(field, value) {
		var me = this;
		
		switch (field.itemId) {
			case 'tfSallerName': {
				if (value.length > 0) {
					field.getTrigger('search').hide();
					field.getTrigger('clear').show();
				} else {
					field.getTrigger('search').show();
					field.getTrigger('clear').hide();
					
					me.onRemove_FieldValue(field);
				}
				break;
			}

		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onRemove_FieldValue()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onRemove_FieldValue: function(field) {
		var me = this;
	

		if (field.itemId == 'tfSallerName') {
			me.getView().down('#tfSallerCode').setValue('');
		}
    	field.setValue('');
	},	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onHeaderCheckChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onHeaderCheckChange: function(column, checked, e, eOpts){
		var me = this;
		
		console.log(column);
		console.log(checked);
		
        var grid = column.up('grid');
        var store = grid.getStore();
        var cust_code = '';
        var cust_name = '';
        var cnt = false;
        
        store.each(function(record) {            
     	   
        	if(!cust_code){
        		cust_code = record.get('CUSTOMER_CODE')
        		cust_name = record.get('CUSTOMER_NAME')
        	}else{
        		
        		if(cust_code != record.get('CUSTOMER_CODE')){
        			cnt++;
        		}
        	}
         });
        
        if(cnt != 0){
        	showToast('알림', '여러 거래처를 선택할수 없습니다!')
        	
	        store.each(function(record) {            
	        	record.set('CHECK_FLAG', false);
	         });
        	
        	return;
        }
        
        me.getView().down('#txtCustCode').setValue(cust_code);
        me.getView().down('#txtCustName').setValue(cust_name);
	},

});