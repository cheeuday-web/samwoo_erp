Ext.define('iPlusERP.controller.MA.WMA500.WMA528_REMAKE_CT', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WMA528_REMAKE_CT',
	
	rSelect: 0,
	rRecord: false,
	rCustCode: false,
	rSelectKey: false,

	init: function() {
		this.control(
			{
				'WMA528_REMAKE_VW': {
					
				},
//				'WMA528_REMAKE_VW menu': {					
//					show: this.onMenu_Show,
//					click: this.onMenu_Click,
//				},
//				'WMA528_REMAKE_VW #grid_OutExe1 checkcolumn': {
//					beforecheckchange: this.onBeforeCheckChange,
//					checkchange: this.onCheckChange
//				},
//				'WMA528_REMAKE_VW #grid_OutExe1': {
//					select: this.onSelect,
//					itemdblclick : this.onitemdblclick
//				},
//				'WMA528_REMAKE_VW #grid_OutExe2': {
//					beforeedit: this.onBeforeEdit,
//					edit: this.onEdit,
//					itemdblclick : this.onitemdblclick
//				},
//				'WMA528_REMAKE_VW button': {
//					click: this.onBtn_Click
//				},
//				'WMA528_REMAKE_VW textfield': {
//					keyup : this.onKeyUp
//				},
//				'WMA528_REMAKE_VW combo': {
//					
//					change: this.onComboChange
//				},
				
			}
		);
		
//		onSetCommonCombo(this, 'storeCombo_02', '509'); // 배송방법
//		onSetCommonCombo(this, 'storeCombo_OrderGbn', '504'); // 수주구분
//		onSetCommonCombo(this, 'storeCombo_OrderGbn2', '504'); // 수주구분
//		onSetCommonCombo(this, 'storeCombo_Plant', '132'); // 사업장
//		onSetCommonCombo(this, 'storeCombo_03', '134'); // 생산팀
		
		this.onSet_Plant();
		this.onSet_BeginValue();
		this.onSet_ClosingDate();
		this.onSetCombo_Warehouse();
	},
	
	onComboChange: function(field, value) {
		var me = this;
		
		switch (field.itemId) {
			case 'combo_Warehouse': {
				me.onView();
				break;
			}
		}
	},	
	onSetCombo_Warehouse: function() {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_Warehouse');
		
		store.load({
			params: {
				FACTORY_CODE : gFactoryCode,
				PLANT_CODE : '',
				TYPE_FLAG : '3'
			},
			callback: function(records, operation, success) {
				if (success) {
					
					me.getView().down('#combo_Warehouse').setStore(store);
					me.onSetCombo_Warehouse_01(gPlantCode);
				}
			}
		});
	},
	onSetCombo_Warehouse_01: function(plant_code) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_Warehouse_01');
		
		store.load({
			params: {
				FACTORY_CODE : gFactoryCode,
				PLANT_CODE : plant_code,
				TYPE_FLAG : '3'
			},
			callback: function(records, operation, success) {
				if (success) {
					
					me.getView().down('#combo_Warehouse').setValue(store.getAt(0));
				}
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSet_ClosingDate()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onSet_ClosingDate: function() {
		var me = this,
			store = this.getViewModel().getStore('store_ClosingDate');
		
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode // 사업장 코드
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().down('#tf_ClosingDate').setValue(records[0].get('FINISH_DAY').replace(/-/gi, ''));
					me.getView().down('#tf_Info').setValue("<i class='fa fa-info-circle' aria-hidden='true'></i> 입출고 마감일은 " + records[0].get('FINISH_DAY') + " 입니다.");

				}
			}
		});
	},
	
	onBtn_MoveOutPlan: function (btn) {
		var me = this;
		
		var isThere = false;
		
		var store_01 = me.getView().down('#grid_OutExe1').getStore();
		var store_02 = me.getView().down('#grid_OutExe2').getStore();
		
		var form = me.getView().down('#form_Main').getForm();
		
		var arrayRecords = [];
		
		for(var i = 0 ; i < store_01.getCount() ; i++){
			var rec =  store_01.getAt(i);
			var cRec = rec.copy(null);
			
			if(rec.get('SELECT')){
				
				if(rec.get('SAVE_TIME_STOCK_QTY') < 0){
					Ext.Msg.alert('알림', '재고량이 없습니다');
					rec.set('SELECT', false);
					return ;
				}
			    if(me.getView().down('#combo_Warehouse').getValue()===rec.get('INPUT_WAREHOUSE_CODE')){
			        Ext.Msg.alert('알림', '입고창고와 출고창고가 같습니다[No : ' + (i+1)+ ']');
			        return ;
		        }
			    
				isThere = true;
				var searchRecord = store_02.findRecord('MAIN_KEY', rec.get('MAIN_KEY'));
				
				if(!searchRecord){
					cRec.set('OUTPUT_WAREHOUSE_CODE', rec.get('OUTPUT_WAREHOUSE_CODE'));
					cRec.set('OUTPUT_WAREHOUSE_NAME', rec.get('OUTPUT_WAREHOUSE_NAME'));
					cRec.set('OUT_WL_CODE', rec.get('OUT_WL_CODE'));
					cRec.set('OUT_WL_NAME', rec.get('OUT_WL_NAME'));
					cRec.set('LOT_INFO', rec.get('LOT_INFO'));
					cRec.set('ORDER_QTY', rec.get('OUTPUT_REMAIN_QTY'));
//					cRec.set('OUTPUT_QTY', parseInt(rec.get('OUTPUT_REMAIN_QTY')) <= parseInt(rec.get('STOCK_QTY')) ? parseInt(rec.get('OUTPUT_REMAIN_QTY')) : parseFloat(rec.get('STOCK_QTY')));
					cRec.set('OUTPUT_QTY', parseFloat(rec.get('OUTPUT_REMAIN_QTY')) <= parseFloat(rec.get('STOCK_QTY')) ? parseFloat(rec.get('OUTPUT_REMAIN_QTY')) : parseFloat(rec.get('STOCK_QTY')));
					cRec.set('OPMAN_CODE', gUserId);
					cRec.set('OPTIME', '');
					cRec.set('IUD', 'IU');				
					cRec.set('OUTPUT_DATE', Ext.util.Format.date( me.getView().down('#dfOutputDate').getValue(), 'Ymd'));
					cRec.set('DEFAULT_WL_CODE', rec.get('DEFAULT_WL_CODE'));
					cRec.set('DEFAULT_WL_NAME', rec.get('DEFAULT_WL_NAME'));
					arrayRecords.push(cRec);
				}
			}
		}
		
		if (!isThere) {
			Ext.Msg.alert('알림', '자재출고 처리대상을 선택하세요.');
			return;
		}
		
		if (form.findField('OUTPUT_NO').getValue() != '') {			
			if (store_02.getCount() > 0) {
				store_02.removeAll();
				store_02.clearData();
			}
		}

		store_02.add(arrayRecords);

		//리셋은 맨 마지막에 처리
		form.reset();

		me.rSelectKey = false;
		form.loadRecord(arrayRecords[0]);
		form.findField('OUTPUT_DATE').setValue(getServerDateSync());
		
	},	
	//*******************************************************
	//* 대상을 더블클릭 하여 적용시킨다
	//*******************************************************
	onitemdblclick: function(view, record, item, index, e, eOpts ) {
		var me = this;
		
		var selectGrid = me.getView().down('#grid_OutExe1');
		var selectStore = selectGrid.getStore();
		
		var outGrid = me.getView().down('#grid_OutExe2');
		var outStore = outGrid.getStore();
		
		var form = me.getView().down('#form_Main').getForm();
		var selectRecrods = [];
		
		var cRecord = record.copy(null);
		
		//하단 자재출고등록 리스트 삭제기능.
		if(view.grid.ownerGrid.itemId == 'grid_OutExe2'){
			if(me.getView().down('#tf_OutputNo').getValue() == ''){
				
				Ext.MessageBox.show({
					title:'알림',
					msg: ' 자재출고 처리대상에서 삭제하시겠습니까?',
					buttons: Ext.Msg.YESNO,
					icon: Ext.MessageBox.INFO,
					buttonText:{ 
						yes: '예(Y)', 
						no: '아니요(N)'
					},
					fn: function(btn){
						if (btn == 'yes'){ 
							outStore.remove(record);
						}else if (btn == 'no') {
							return false;
						}
					}
				});
				
			}
			return;		
		}
		//더블클릭시 출고번호가 존재할경우 그리드를 클리어한다.
		if(view.grid.ownerGrid.itemId == 'grid_OutExe1'){
			
			if (form.findField('OUTPUT_NO').getValue() != '') {			
				
				if (outStore.getCount() > 0) {
					me.getView().down('#tf_OutputNo').setValue(null);
					outStore.removeAll();
					outStore.clearData();
				}
			}
		}

		//1. 해당품목의 LOT정보를 조회한다.
		var lotStore = me.getViewModel().getStore('gridStore_OutExe1_Lot');
		
		lotStore.load({
			params: {
				SEARCH_ITEM_NAME: record.get('MATERIAL_CODE'),
				WAREHOUSE_CODE : me.getView().down('#combo_Warehouse').getValue(),
				PLANT_CODE : gPlantCode,
				TYPE_FLAG : ''
				
			},
			callback: function(records, op, success) {
				if (success) {

					if (records.length == 0) {
						console.log(records.length);
						var win;
						if (!win) {
							win = Ext.create('iPlusERP.view.MA.WMA500.WMA528_REMAKE_WIN01');
							win.getController().pCtrl = me;
							win.getController().pLocation = me.getView().down('#btn_MoveOutPlan').up('grid');//btn.up('grid');
							win.getController().pParam1 = me.rRecord.get('MATERIAL_CODE');
							win.getController().pParam2 = me.getView().down('#combo_Warehouse').getValue(); // 창고코드
							win.getController().pParam3 = gPlantCode; // 사업장
							win.getController().pParam4 = ''; // 창고구분			
						}
						win.show();
						win.getController().onView();						
						
					}else if(records.length == 1) {

						
						var searchRecord = outStore.findRecord('MAIN_KEY', record.get('MAIN_KEY'));
						if(!searchRecord){
							
							cRecord.set('OUTPUT_WAREHOUSE_CODE', records[0].get('WAREHOUSE_CODE'));
							cRecord.set('OUTPUT_WAREHOUSE_NAME', records[0].get('WAREHOUSE_NAME'));
							cRecord.set('OUT_WL_CODE', records[0].get('WL_CODE'));
							cRecord.set('OUT_WL_NAME', records[0].get('WL_NAME'));
							cRecord.set('LOT_INFO', records[0].get('LOT_NO'));
							cRecord.set('ORDER_QTY', parseInt(record.get('OUTPUT_REMAIN_QTY')));
							cRecord.set('ORDER_QTY', parseFloat(record.get('OUTPUT_REMAIN_QTY')));
							cRecord.set('OUTPUT_DATE', Ext.util.Format.date( me.getView().down('#dfOutputDate').getValue(), 'Ymd'));
							cRecord.set('OUTPUT_QTY', parseFloat(record.get('OUTPUT_REMAIN_QTY')) >= parseFloat(records[0].get('STOCK_QTY')) ? parseFloat(records[0].get('STOCK_QTY')) : parseFloat(record.get('OUTPUT_REMAIN_QTY')));
							cRecord.set('REMARK', '');
							cRecord.set('DEFAULT_WL_CODE', records[0].get('DEFAULT_WL_CODE'));
							cRecord.set('DEFAULT_WL_NAME', records[0].get('DEFAULT_WL_NAME'));
							outStore.add(cRecord);
							
							//OUTPUT_REMAIN_QTY
						}else{
							Ext.Msg.alert('알림', '이미 등록한 품목은 적용할 수 없습니다.');
							return;
						}

					}else if(records.length > 1) {
						var win;
						if (!win) {
							win = Ext.create('iPlusERP.view.MA.WMA500.WMA528_REMAKE_WIN01');
							win.getController().pCtrl = me;
							win.getController().pLocation = me.getView().down('#btn_MoveOutPlan').up('grid');
							win.getController().pParam1 = me.rRecord.get('MATERIAL_CODE');
							win.getController().pParam2 = me.getView().down('#combo_Warehouse').getValue(); // 창고코드; // 창고코드
							win.getController().pParam3 = gPlantCode; // 사업장
							win.getController().pParam4 = '3'; // 창고구분			
						}
						win.show();
						win.getController().onView();
					}
					
				}
			}
		});
		
	},	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onKeyUp()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onKeyUp: function(field, event, eOpts) {
		var me = this;

		if(event.getKey() == event.ENTER){

			switch (field.itemId){
				case 'tf_Search':
					me.onView();
					
					break;
					
			}
		}
	},		

	onSet_Plant: function() {
		var me = this;
		
		me.getView().down('#cboPlant').setValue(gPlantCode);
		me.getView().down('#cboPlant').originalValue = gPlantCode;
	},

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

	onKeyPress: function(textfield, event, options) {
		var me = this;
		if(event.getKey() == event.ENTER){
			var btn = me.getView().down('#btn_Search');
			this.onView_SearchField(btn);
        }
	},

	onNew: function () {
		var me = this;

		me.rSelectKey = false;
		me.rRecord = false;

		var form = me.getView().down('#form_Main');

		// 폼의 최초 세팅값을 다시 설정함.
		var fields = form.getForm().getFields().items;
		Ext.each(fields, function(field){
			field.originalValue = field.beginValue;
		});
							
		form.getForm().reset();
		
		var outStore = me.getViewModel().getStore('gridStore_OutExe2');
		if (outStore.getCount() > 0) {
			outStore.removeAll();
			outStore.clearData();
		}
	},
 
	onView: function() {
		var me = this;
		
		me.rRecord = false;
		
		me.onView_Out1();
	},
	onView_Out1: function () {
		var me = this;
		var FACTORY_CODE 			= gFactoryCode
		var OUTPUT_DATE_FROM		= Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(),'Ymd');
		var OUTPUT_DATE_TO			= Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(),'Ymd');
		var OUTPUT_WAREHOUSE_CODE	= '';
		var SEARCH_ITEM_NAME		= me.getView().down('#tf_Search').getValue();
		var PLANT_CODE				= me.getView().down('#cboPlant').getValue();
		var WAREHOUSE_CODE			= me.getView().down('#combo_Warehouse').getValue();
		
		var store = me.getViewModel().getStore('gridStore_OutExe1');
		store.load({
			params: {
				FACTORY_CODE 			: FACTORY_CODE,
				OUTPUT_DATE_FROM 		: OUTPUT_DATE_FROM,
				OUTPUT_DATE_TO			: OUTPUT_DATE_TO,
				OUTPUT_WAREHOUSE_CODE	: '',
				EMPLOYEE_NO				: gUserId,
				OUT_FLAG				: '0',				//요청건만 조회
				SEARCH_ITEM_NAME		: SEARCH_ITEM_NAME,
				PLANT_CODE				: PLANT_CODE,
				WAREHOUSE_CODE			: WAREHOUSE_CODE
			},
			callback: function(records, op, success){
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},

	onView_Out3: function () {
		var me = this;

		var store = me.getViewModel().getStore('gridStore_OutExe3');
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				SHIPPING_NO: '',
			},
			callback: function(records, op, success){
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},
	
	onSelect: function (rowmodel, record, index, eOpts) {
		var me = this;
		
		//하나의 품목만 처리한다.
//		me.onNew();

		me.rSelect = index;
		me.rRecord = record;
		
	},

	onBtn_Click: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_Apply': {	
				me.onBtn_Menu_Click(btn); // 접수일 적용
				break;
			}
			case 'btn_Apply2': {	
				me.onBtn_Menu_Click(btn); // 납기일 적용
				break;
			}
			case 'btn_Search': {	
				me.onView_SearchField(btn); // 검색어로 조회
				break;
			}
			case 'btn_SearchReset': {	
				me.onReset_SearchField(btn); // 검색어 초기화
				break;
			}
			case 'btn_OptionApply': {	
				me.onView_OptionField(btn); // 선택사항 적용
				break;
			}
			case 'btn_OptionReset': {	
				me.onReset_OptionField(btn); // 선택사항 초기화
				break;
			}
			case 'btn_MoveOutPlan': {
				me.onBtn_MoveOutPlan(btn);
				break;
			}
			case 'btn_RegOutExe': {
				me.onBtn_RegOutExe(btn);
				break;
			}
		}
	},


	onSet_Lot: function (grid, pStore) {
		var me = this;

		var selectGrid = me.getView().down('#grid_OutExe1');
		var selectStore = selectGrid.getStore();

		var outGrid = me.getView().down('#grid_OutExe2');
		var outStore = outGrid.getStore();

		var form = me.getView().down('#form_Main').getForm();
		
		if (form.findField('OUTPUT_NO').getValue() != '') {		
			
			if (outStore.getCount() > 0) {
				me.getView().down('#tf_OutputNo').setValue(null);
				outStore.removeAll();
				outStore.clearData();
			}
		}
		
		me.rSelectKey = false;
		
		var arrayRecords = [];
		var sumQty = 0;
		outStore.each(function (record) {
			if(me.rRecord.get('MATERIAL_CODE')==record.get('MATERIAL_CODE')){
				sumQty += record.get('OUTPUT_QTY');
			}
		});
		
		for (var i = 0; i < pStore.getCount(); i++) {
			var cRecord = me.rRecord.copy(null);
			var record = pStore.getAt(i);

			if (record.get('SELECT')) {

				var searchRecord = outStore.findRecord('MATERIAL_CODE', record.get('MATERIAL_CODE'));
				
				if (!searchRecord) {
					
					if (cRecord.get('ORDER_QTY') > sumQty) {
						var searchRecord = outStore.findRecord('LOT_NO', record.get('LOT_NO'));
						
						if (!searchRecord) {
							
							cRecord.set('OUTPUT_WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));
							cRecord.set('OUTPUT_WAREHOUSE_NAME', record.get('WAREHOUSE_NAME'));
							cRecord.set('OUT_WL_CODE', record.get('WL_CODE'));
							cRecord.set('OUT_WL_NAME', record.get('WL_NAME'));
							cRecord.set('LOT_INFO', record.get('LOT_NO'));
							cRecord.set('OUTPUT_QTY', cRecord.get('ORDER_QTY') <= sumQty + record.get('STOCK_QTY') ? cRecord.get('ORDER_QTY') - sumQty : record.get('STOCK_QTY'));
							cRecord.set('OPMAN_CODE', gUserId);
							cRecord.set('OPTIME', '');
							cRecord.set('IUD', '');
							cRecord.set('OUTPUT_DATE', Ext.util.Format.date( me.getView().down('#dfOutputDate').getValue(), 'Ymd'));
							cRecord.set('DEFAULT_WL_CODE', record.get('DEFAULT_WL_CODE'));
							cRecord.set('DEFAULT_WL_NAME', record.get('DEFAULT_WL_NAME'));

							arrayRecords.push(cRecord);
							
							sumQty += cRecord.get('OUTPUT_QTY');
						}
					}

				}else{
					
					Ext.Msg.alert('알림', '이미 등록한 품목은 적용할 수 없습니다.');
					return;
				}
			}
		}
		outStore.add(arrayRecords);
		
		outStore.each(function (record, index) {
//			console.log(record);
		});
	},

	onReg: function (btn) {
		var me = this;

		var form = me.getView().down('#form_Main').getForm()
			, values = form.getFieldValues()
			, store = me.getView().down('#grid_OutExe2').getStore();
		
		var CLOSING_DATE = me.getView().down('#tf_ClosingDate').getValue();
		var OUTPUT_DATE_ORIGIN = me.getView().down('#tf_OutPutDate_Origin').getValue();
		var OUTPUT_DATE = Ext.util.Format.date( me.getView().down('#dfOutputDate').getValue(), 'Ymd');
		var Main_No = me.getView().down('#tf_OutputNo').getValue();
		
		if (store.getCount() == 0) {
			Ext.Msg.alert('알림', '자재출고 대상이 없습니다.');
			return;
		}

		if(Main_No != ''){
			if(OUTPUT_DATE_ORIGIN <= CLOSING_DATE){
				Ext.Msg.alert('알림', '출고일은 입출고 마감일 이전으로 선택할 수 없습니다.');
				return;
			}
				
		}else{
			if(OUTPUT_DATE <= CLOSING_DATE){
				Ext.Msg.alert('알림', '출고일은 입출고 마감일 이전으로 선택할 수 없습니다.');
				return;
			}
		}
		
		for(var i=0 ; i < store.getCount() - 1 ;i++){
			var rec = store.getAt(i);
			if(Ext.util.Format.date(values.OUTPUT_DATE, 'Ymd') < Ext.util.Format.date(rec.get('OUT_DATE'), 'Ymd')){
				
				Ext.Msg.alert('알림', '출고일은 출고요청일 이전으로 등록할 수 없습니다.');
				return;
			}
		}
		me.getView().getEl().mask('데이터 저장중..');
		
		form.submit({
			url: ipAddr + '/com/MA/WMA500/jvWMA528_04_IUD',
			params: {
				FACTORY_CODE: gFactoryCode,
				OPMAN_CODE: gUserId,
				IUD: 'IU',
				OUTPUT_EMPCD : gUserId,
				OUTPUT_DEPTCD : gDeptCode,
			
				OUTPUT_DATE : Ext.util.Format.date( me.getView().down('#dfOutputDate').getValue(), 'Ymd')
			},
			
//			waitMsg: '자재출고처리중...',
			
			success: function(fp, res) {
				var obj = JSON.parse(res.response.responseText);
				me.rSelectKey = obj.SERIAL_KEY;

				me.onReg_OutDetail(me.rSelectKey, form); // 디테일 저장
			},
			failure: function(response, request) {
				Ext.Msg.alert('시스템', '자재출고처리를 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},
	onReg_OutDetail: function (mainKey, form) {
		var me = this;

		var grid = me.getView().down('#grid_OutExe2');
		var store = grid.getStore();
//		var arrayItems = [];
		
        var tSize = 1;
        var pageSize = 500;
        var emptySize = 0;
        
        console.log("store.getCount():" + store.getCount());
        
        if (store.getCount() > pageSize) {
        	emptySize = store.getCount() % pageSize;
            tSize = store.getCount() / pageSize;
            tSize = (emptySize > 0) ? tSize + 1 : tSize;
        }
        console.log("tSize:" + tSize);
        var isThere = false;
        
        for (var i = 0; i < parseInt(tSize); i++) {
            var iRow = 0;
            var dSize = 0;
            if (i == 0) {
               dSize = pageSize + iRow;
            } else {
               dSize = pageSize;
               iRow = (dSize * i);
               dSize = iRow + dSize;
            }
            console.log("iRow:" + iRow);
            console.log("dSize:" + dSize);
            console.log("out_date:" + Ext.util.Format.date( me.getView().down('#dfOutputDate').getValue(), 'Ymd'));
            
            var records = [];
            for (var j = iRow; j < dSize; j++) {
                var wt_end_dt = '';
                if (j < store.getCount()) {
                	var rec = store.getAt(j);
                	
//	       			console.log(i + "/" + j + "/" + iRow);
	       			console.log("store.getCount():j = " + store.getCount() + ":" + j);
	       			
                	rec.set('FACTORY_CODE', mainKey.split('/')[0]);
	    			rec.set('OUTPUT_NO', mainKey.split('/')[1]);
	    			rec.set('OUTPUT_SEQNO', j+1);
	    			rec.set('OPMAN_CODE', gUserId);
	    			rec.set('IUD', !rec.get('IUD') ? 'IU' : rec.get('IUD'));
	    			rec.set('OUTPUT_EMPCD', gUserId);
//	    			rec.set('OUTPUT_DATE', Ext.util.Format.date( me.getView().down('#dfOutputDate').getValue(), 'Ymd'));
	    			rec.data.OUTPUT_DATE = Ext.util.Format.date( me.getView().down('#dfOutputDate').getValue(), 'Ymd');
	    			records.push(rec.data);
                }
            }
            
            console.log(records);
            
    		Ext.Ajax.request({
    			url: ipAddr + '/com/MA/WMA500/jvWMA528_05_IUD',
    			timeout: 30000, 
    			method: 'POST',
    			params: { 
    				data: Ext.util.JSON.encode(records)
    			},
    			success : function(response) {

    			},
    			failure : function(){
    				isThere = true;
    				return;
    			}
    		});
    		
    		console.log('=================');
        }

        if (isThere) {
            showToast('알림', '저장하는 중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
            win.getEl().unmask();                              
            return;
        }
        
        Ext.defer(function() {
        	showToast('알림', '저장 하였습니다.');   
            me.getView().getEl().unmask();                        
            
			me.onView();
			me.onView_OutMain(mainKey.split('/')[0], mainKey.split('/')[1], form);
			me.onView_OutDetail(mainKey.split('/')[0], mainKey.split('/')[1]);
            
        }, 2000 * Number(tSize).toFixed(0))
        
        
//		for (var i=0; i<store.getCount(); i++) {
//			var rec = store.getAt(i);
//			
//			rec.set('FACTORY_CODE', mainKey.split('/')[0]);
//			rec.set('OUTPUT_NO', mainKey.split('/')[1]);
//			rec.set('OUTPUT_SEQNO', i+1);
//			rec.set('OPMAN_CODE', gUserId);
//			rec.set('IUD', !rec.get('IUD') ? 'IU' : rec.get('IUD'));
//			rec.set('OUTPUT_EMPCD', gUserId);
//			rec.set('OUTPUT_DATE', Ext.util.Format.date( me.getView().down('#dfOutputDate').getValue(), 'Ymd'));
//			
//			arrayItems.push(rec.data);
//		}


		
//		store.sync({
//			success: function() {
//				showToast('알림', '저장 하였습니다.');
//				
//				//소모처리저장
////				me.onReg_TCS152(mainKey, form, store);
//				
////				//조회
//				me.onView();
//				me.onView_OutMain(mainKey.split('/')[0], mainKey.split('/')[1], form);
//				me.onView_OutDetail(mainKey.split('/')[0], mainKey.split('/')[1]);
//			},
//			callback: function() {
//			}
//		});
		
		
	},

	//자동소모처리
	onReg_TCS152: function (mainKey, form, store) {
		var me = this;
		
		var grid = me.getView().down('#grid_OutExe2');
		var store_Temp = grid.getStore();
		var store = me.getViewModel().getStore('gridStore_TCS152');

//		var modifiedRecords = store_Temp.getModifiedRecords(); //수정여부 확인
//		var removedRecords = store_Temp.getRemovedRecords(); //삭제여부 확인    
//		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
//		   Ext.Msg.alert('알림', '변경된 내역이 없습니다.');      
//		   return ;
//		}
		
		console.log('store_Temp.getCount() : ' + store_Temp.getCount());
		
		var records = [];
		store_Temp.each(function(record) {
			
			records.push(record.copy(null));
		});
		store.add(records);
		
//		for (var i=0; i<store.getCount(); i++) {
//			var rec = store.getAt(i);
//
//			if(rec.get('T_ORDER_NO_01')){
//				rec.set('FACTORY_CODE', mainKey.split('/')[0]);
//				rec.set('REPAIR_NO',rec.get('T_ORDER_NO_01'));
//				rec.set('MAT_SEQ', 0);
//				rec.set('OUT_DATE', Ext.util.Format.date(me.getView().down('#dfOutputDate').getValue(), 'Ymd'));
//				
////				rec.set('OUT_WAREHOUSE_CODE', me.getView().down('#cbo_WAREHOUSE2').getValue());
//				
//				rec.set('OUT_WAREHOUSE_CODE', rec.get('INPUT_WAREHOUSE_NAME'));
//				rec.set('OUT_QTY', rec.get('OUTPUT_QTY'));
//				rec.set('MODEL_020_CODE', '');
//				rec.set('ERROR_021_CODE', '');
//				rec.set('EMPLOYEE_NO', gUserId);
//				rec.set('IUD', !rec.get('IUD') ? 'IU' : rec.get('IUD'));
//			}
//
//			
//		}
//
//		store.sync({
//			success: function() {
//				showToast('알림', '저장 하였습니다.');
//				
//				//조회
//				me.onView();
//				me.onView_OutMain(mainKey.split('/')[0], mainKey.split('/')[1], form);
//				me.onView_OutDetail(mainKey.split('/')[0], mainKey.split('/')[1]);				
//
//			},
//			callback: function() {
//			}
//		});
	},	

	onDelete: function () {
		var me = this;

		var grid = me.getView().down('#grid_OutExe2');
		var store = grid.getStore();

		var isThere = false;
		var sCnt = 0;
		
		var CLOSING_DATE = me.getView().down('#tf_ClosingDate').getValue();
		var OUTPUT_DATE_ORIGIN = me.getView().down('#tf_OutPutDate_Origin').getValue();
		
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);
			
			if (rec.get('DELETE_FLAG')) {
				sCnt += 1;
				isThere = true;
			}
		}
		
		if(OUTPUT_DATE_ORIGIN <= CLOSING_DATE){
			Ext.Msg.alert('알림', '입출고 마감일 이전 데이타는 삭제할 수 없습니다.');
			return;
		}	

		if (!isThere) {
			Ext.Msg.alert('알림', '삭제 대상을 선택하세요.');
			return;
		}

		if (!me.rSelectKey) {
			var records = [];
			for (var i=0; i<store.getCount(); i++) {
				var rec = store.getAt(i);

				if (rec.get('DELETE_FLAG')) {
					rec.set('OPMAN_CODE', gUserId);
					rec.set('IUD', 'D');

					records.push(rec);
				}
			}

			store.remove(records);
			return;
		}

		Ext.MessageBox.show({
			title:'알림',
			msg: '선택한 ' + sCnt + '건의 자재출고처리건을 삭제할까요?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING, 
			buttonText:{ 
				yes: '예(Y)', 
				no: '아니요(N)' 
			},
			fn: function(btn){
				if (btn == 'yes') {
					for (var i=0; i<store.getCount(); i++) {
						var rec = store.getAt(i);

						if (rec.get('DELETE_FLAG')) {
							rec.set('OPMAN_CODE', gUserId);
							rec.set('IUD', 'D');
						}
					}

					store.sync({
						success: function() {
							showToast('알림', '삭제 하였습니다.');
							me.onView();
							store.reload();
						},
						callback: function() {
						}
					});
				}
			}
		});
	},

	onView_OutMain: function (factoryCode, mainNo) {
		var me = this;

		
		var store = me.getViewModel().getStore('formStore_OutExe');
		store.load({
			params: {
				FACTORY_CODE: factoryCode,
				OUTPUT_NO: mainNo,
				EMPLOYEE_NO : gUserId
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					var form = me.getView().down('#form_Main').getForm();
					form.loadRecord(records[0]);
				}
			}
		});
	},

	onView_OutDetail: function (factoryCode, mainNo) {
		var me = this;

		var store = me.getViewModel().getStore('gridStore_OutExe2');
		store.load({
			params: {
				FACTORY_CODE: factoryCode,
				OUTPUT_NO: mainNo,
				EMPLOYEE_NO : gUserId
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.onNew();
						return;
					}
				}
			}
		});
	},



	onBtn_Menu_Click: function(menu) {
		var me = this;

		var btn = menu.up('button');
		
		if (btn.itemId == 'btn_SearchDate01') { 
			me.onSet_BtnText(btn, '출고(요청)일', menu); 
		} else if (btn.itemId == 'btn_SearchDate02') { 
			me.onSet_BtnText(btn, '납기일', menu); 
		}
	},
	
	onSet_BtnText: function(btn, defaultText, menu) {
		var me = this;
		
		var settingDate = getServerDateSync()
		,	toDate = getServerDateSync()
		,	fromDate = getServerDateSync()
		,	gubun = menu.gubun; 
			
		if (gubun == '00') {
			settingText = defaultText;
			toDate.setMonth(toDate.getMonth() + 1);
			fromDate.setMonth(fromDate.getMonth() - 1);
			
			if (btn.itemId == 'btn_SearchDate02') {
				toDate = null;
				fromDate = null;
			}		
			me.getView().down('#' + btn.dfLink + '_ToDate').setValue(toDate);
			me.getView().down('#' + btn.dfLink + '_FromDate').setValue(fromDate);
		} else {
			if (gubun == '01') {
//				toDate.setDate(toDate.getDate() - 1);
				fromDate.setDate(fromDate.getDate());
			} else if (gubun == '02') { 
//				toDate.setDate(toDate.getDate() - 7);
				fromDate.setDate(fromDate.getDate() - 7);
			} else if (gubun == '03') {
//				toDate.setMonth(toDate.getMonth() - 1);
				fromDate.setMonth(fromDate.getMonth() - 1);
			} else if (gubun == '04') {
//				toDate.setFullYear(toDate.getFullYear() - 1);
				fromDate.setFullYear(fromDate.getFullYear() - 1);
			} else if (gubun == '05') {
				toDate = me.getView().down('#' + btn.dfLink + '_ToDate').getValue();
				fromDate = me.getView().down('#' + btn.dfLink + '_FromDate').getValue();
				menu.ownerCt.hide();
			}
			
			me.getView().down('#' + btn.dfLink + '_ToDate').setValue(toDate);
			me.getView().down('#' + btn.dfLink + '_FromDate').setValue(fromDate);

			toDate = me.getView().down('#' + btn.dfLink + '_ToDate').getValue();
			fromDate = me.getView().down('#' + btn.dfLink + '_FromDate').getValue();

			settingText = defaultText + ' ' + Ext.util.Format.date(fromDate, 'Y/m/d') + '~' + Ext.util.Format.date(toDate, 'Y/m/d');
		} 
		
		btn.setText(settingText);
		
		me.onView();
	},
	
	onView_SearchField: function(btn) {
		var me = this;

		var search1 = me.getView().down('#serchCustName').getValue()
		,	search2 = me.getView().down('#SearchItem').getValue()
		,	search3 = me.getView().down('#serchOrderNo').getValue();
		
		if (search1 || search2 || search3) {			
			btn.up('button').setText('검색어 설정됨');
		} else {
			btn.up('button').setText('검색어');
		}
		
		var menu = btn.up('toolbar').ownerCt;
		menu.hide();

		me.onView();
	},
	
	onReset_SearchField: function(btn) {
		var me = this;

		btn.up('button').setText('검색어');

		me.getView().down('#serchCustName').setValue('');
		me.getView().down('#SearchItem').setValue('');
		me.getView().down('#serchOrderNo').setValue('');
	},
	
	onView_OptionField: function(btn) {
		var me = this;
		
		var opt1 = me.getView().down('#cboPlant').getValue()
		
		if (opt1) {			
			btn.up('button').setText('선택사항 설정됨');
		} else {
			btn.up('button').setText('선택사항');
		}
		
		var menu = btn.up('toolbar').ownerCt;
		menu.hide();
		
		me.onView();
	},
	
	onReset_OptionField: function(btn) {
		var me = this;
		
		btn.up('button').setText('선택사항');

		me.getView().down('#cboPlant').setValue(gPlantCode);
	},

	onMenu_Show: function (menu, item) {
		var me = this;

		var btn = menu.up('button');
		if (!btn || !btn.ytype) {
			return;
		}

		me.rClickField = false;
	},
	
	onMenu_Click: function (menu, item) {
		var me = this;

		var btn = menu.up('button');
		if (!btn || !btn.ytype) {
			return;
		}

		if (item && item.xtype == 'textfield') {
			me.rClickField = item;
		}
	},

	onMenu_MouseOver: function (menu, item) {
		var me = this;

		var btn = menu.up('button');
		if (!btn || !btn.ytype) {
			return;
		}
		
		if (me.rClickField) {
			me.rClickField.focus();
			return;
		}
	},
	
	onRenderer_OrderGbn: function(value) {
		var me = this;

		var store = this.getViewModel().getStore('storeCombo_OrderGbn2');		
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME_FULL');
			}
		}
	},

	onBeforeCheckChange: function(checkcolumn, rowIndex, checked, record, e, eOpts) {
		var me = this;

		if (me.rCustCode) {
			if (me.rCustCode != record.get('M_CUSTOMER_CODE')) {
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

							record.set('SELECT', true);
							store.each(function (record, index) {
								if (rowIndex != index) {
									record.set('SELECT', false);
								}
							});
							grid.getSelectionModel().select(rowIndex);

							var outStore = me.getViewModel().getStore('gridStore_OutExe2');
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
	
	onCheckChange: function(checkcolumn, rowIndex, checked, record, e, eOpts) {
		var me = this;
		
		var grid = checkcolumn.view;
		var store = grid.getStore();
		var record = store.getAt(rowIndex);
		
		grid.getSelectionModel().select(rowIndex);
		me.rCustCode = record.get('M_CUSTOMER_CODE');
		
	},

	onRemove_OutExe: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);

		var store = grid.getStore();
		
		var sm = grid.getSelectionModel().getSelection()[0];

		sm.set('OPMAN_CODE', gUserId)
		sm.set('IUD', 'D');

		store.remove(sm);

		Ext.Msg.alert('알림', '선택하신 출하처리내역을 제거하였습니다.<br>변경사항을 반영하려면 [출하처리 저장]버튼을 클릭하여 저장하세요.');
	},

	onPrint: function () {
		var me = this;

		var form = me.getView().down('#form_Main').getForm()
			, values = form.getFieldValues();
		
		if (values.SHIPPING_NO == '') {
			Ext.Msg.alert('알림', '거래명세서 출력 대상이 없습니다.');
			return;
		}

		var url = reportUrl + 'SA/WSA400/WSA402_01_REPORT.jsp?';
		
		var w = window.open("", 'viewer'); 
		
	    var form = document.getElementById('printForm_WSA402_01');
	    form.action = url;
	    form.target = "viewer";
	    form.method = "post";
	    form.FACTORY_CODE.value = gFactoryCode;
	    form.SHIPPING_NO.value = values.SHIPPING_NO;
	    form.OPMAN_CODE.value = gUserId;
	    form.submit();
	},

	onOpenWindow: function (field) {
		var me = this;

		switch (field.name) {
			case 'OUTPUT_NO': {
				var win = Ext.create('Ext.window.Window', {
					title: '자재출고현황',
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
							xtype: 'WMA533_VW'
						}
					]
				});
				win.show();
				win.down('commonToolbar4').setHidden(true);
				win.down('WMA533_VW').getController().onView();
				win.down('#grid_01').on('itemdblclick', function (view, record, item, index, e, eOpts) {
					me.rSelectKey = record.get('FACTORY_CODE') + '/' + record.get('OUTPUT_NO');
					
					me.onView_OutMain(record.get('FACTORY_CODE'), record.get('OUTPUT_NO'));
					me.onView_OutDetail(record.get('FACTORY_CODE'), record.get('OUTPUT_NO'));

					win.close();
				});
			}
		}
	},

	onEdit: function (editor, context, eOpts) {
		var me = this;

//		if (context.field == 'SHIP_UNIT_QTY') {
//			var record = context.record;
//			
//			if (record.get('VAT_FLAG') == '1' && record.get('VAT_GBN') == '0') {
//				record.set('ORDER_AMOUNT', Math.round(context.record.get('ORDER_PRICE') * context.record.get('SHIP_UNIT_QTY') / 11 * 10));
//				record.set('VAT_AMOUNT', (record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')) - record.get('ORDER_AMOUNT'));
//				record.set('TOTAL_AMOUNT', (record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')));
//			} else if (record.get('VAT_FLAG') == '1' && record.get('VAT_GBN') == '1') {
//				record.set('ORDER_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')));
//				record.set('VAT_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY') * 0.1));
//				record.set('TOTAL_AMOUNT',(record.get('ORDER_AMOUNT')) +(record.get('VAT_AMOUNT')));
//			} else {
//				record.set('ORDER_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')));
//				record.set('VAT_AMOUNT', 0);
//				record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('VAT_AMOUNT'));
//			}
//		}
	},
	
	onBeforeEdit: function(editor, context, eOpts) {	// 그리드에서 출하등록(거래명세서)이 존재하면 그 row 수정 비활성화
		var me = this;

		if(me.getView().down('#tf_OutputNo').getValue() != ''){
			showToast('알림','출고처리된 품목은 수정이 불가능합니다. <br>삭제후 다시 처리하세요.');
			return false;
		}

	},
    onClearTriggerClick: function(field) {
    	var me = this;
    	
    	field.setValue('');
    },
});