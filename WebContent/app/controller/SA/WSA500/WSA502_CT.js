/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 세금계산서발행(일괄발행)
 * 파  일  명 : WSA502_CT
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.03.04
 * 수정이력 
 *    1. 2019.03.04
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행(일괄발행) controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA500.WSA502_CT', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WSA502_CT',
    
    
	init: function() {
		this.control(
			{
				/*'WSA502_VW': {
					beforeclose: this.onBeforeClose
				},*/
				'WSA502_VW grid': {
					edit: this.onEdit
				},
				'WSA502_VW fieldcontainer textfield': {
					keypress: this.onKeyPress
				}
			}
		);
		
		this.onSet_cboStore_Factory(); // 사업장
		onSetCommonCombo(this, 'cboStore_RegFlag', '126'); // 조회구분
		onSetCommonCombo(this, 'cboStore_KindFlag', '534'); // 발행구분
		onSetCommonCombo(this, 'storeCombo_VatFlag', '537'); // 부가세구분
		onSetCommonCombo(this, 'storeCombo_VatInFlag', '531'); // 부가세포함여부
		this.onSet_Factory();
	},
	
	onSet_Factory: function() {
		var me = this;
		
		me.getView().down('#FACTORY').setValue(gFactoryCode);
	},
	
	onKeyPress: function(textfield, event, options) {
		var me = this;
		if(event.getKey() == event.ENTER){
				me.onView();	
        }
	},
	
	onSet_cboStore_Factory: function(){	//사업장
		var me = this;
		
		var store = me.getViewModel().getStore('storeCombo_01');
		store.load({
			params: {
				EMPLOYEE_NO : gUserId
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},
	
	onView: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('store_01');
		
		store.load({
			params: {
				FACTORY	: (me.getView().down('#FACTORY').getValue() ? me.getView().down('#FACTORY').getValue() : ''),
				SalesDate_From: Ext.util.Format.date(me.getView().down('#SalesDate_From').getValue(), 'Ymd'),
				SalesDate_To: Ext.util.Format.date(me.getView().down('#SalesDate_To').getValue(), 'Ymd'),
				cboSearchRegFlag_D	: (me.getView().down('#cboSearchRegFlag_D').getValue() ? me.getView().down('#cboSearchRegFlag_D').getValue() : ''),
				cboKindFlag	: (me.getView().down('#cboKindFlag').getValue() ? me.getView().down('#cboKindFlag').getValue() : ''),
				SALES_CUSTOMER: (me.getView().down('#SALES_CUSTOMER').getValue() ? me.getView().down('#SALES_CUSTOMER').getValue() : ''),
				ISSUEDate: Ext.util.Format.date(me.getView().down('#ISSUEDate').getValue(), 'Ymd'),
				ADD_DIVISION: (me.getView().down('#ADD_DIVISION').getValue() ? me.getView().down('#ADD_DIVISION').getValue() : ''),
				VAT_FLAG: (me.getView().down('#VAT_FLAG').getValue() ? me.getView().down('#VAT_FLAG').getValue() : ''),
				OPMAN_CODE: gUserId
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
//					var date = new Date();
//					for (var i=0; i<store.getCount(); i++) {
//						var record = store.getAt(i);
//						if (record.get('ISSUE_DATE') == null) {
//							record.set('ISSUE_DATE', date);
//						}
//						if (record.get('ACC_FORE_DATE') == null) {
//							record.set('ACC_FORE_DATE', date);
//						}
//						record.commit();
//						
//					}
				}
			}
		});
		
	},
	
	onReg: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		var isThere = false;
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.get('SELECT_CHECK')) {
				isThere = true;
				
			}
		}
		
		if(!isThere){
			Ext.Msg.alert('알림', '선택된 내역이 없습니다.');
			return;
		}
		
		// 세금계산서번호가 있는지 없는지 확인(신규인지 아닌지)
		if (me.getView().down('#cboSearchRegFlag_D').getValue() == '2') { // 미등록일때
			me.onGetTaxbillNo(); // 세금계산서번호 생성
		} else if (me.getView().down('#cboSearchRegFlag_D').getValue() == '1') { //등록일때에는 저장
			me.onReg_Main('');		// 세금계산서번호 있으면 저장
		}
		
		
	},
	
	onReg_Main: function(TaxbillNo) {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');      
			return;
		}
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.get('SELECT_CHECK')){
				
				if (!record.get('ADD_DIVISION')) {
					onCellEditFocus2(i, 'ADD_DIVISION', grid);
					return;
				}
				
				if (!record.get('VAT_FLAG')) {
					onCellEditFocus2(i, 'VAT_FLAG', grid);
					return;
				}
				
				if (!record.get('ISSUE_DATE')) {
					onCellEditFocus2(i, 'ISSUE_DATE', grid);
					return;
				}
				
				if (!record.get('ACC_FORE_DATE')) {
					onCellEditFocus2(i, 'ACC_FORE_DATE', grid);
					return;
				}
								
				if (record.dirty) {
					
					if (record.get('TAXBILL_NO') == '') {
						record.set('TAXBILL_NO', TaxbillNo);
					}
					
					if (record.get('TAXBILL_SEQNO') == '') {
						record.set('TAXBILL_SEQNO', 0);
					}
					
					record.set('COLLECTION_FLAG', '0');
					record.set('ORDER_FLAG', '0'); 
					record.set('FACTORY_CODE', gFactoryCode);
					record.set('OPMAN_CODE', gUserId);
					record.set('IRU', 'IU');
				}
			} else {
				record.commit();
			}
			
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
				me.onView();
			},
			callback: function() {
				
			}
		});
		
	},
	
	onDelete: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var isThare = false;
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (!record.get('SELECT_CHECK')) {
				isThare = true;
				
				if (record.dirty) {
					
					record.set('FACTORY_CODE', gFactoryCode);
					record.set('OPMAN_CODE', gUserId);
					record.set('IRU', 'D');
				}
			}
			
		}
		
		if (isThare) {
			Ext.MessageBox.show({
				title:'알림',
				msg: '정말로 삭제하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.WARNING, 
				buttonText:{ 
					yes: '예(Y)', 
					no: '아니요(N)' 
				},
				fn: function(btn){
					if (btn == 'yes'){
					    
					    store.sync({
					    	success: function() {
					    		showToast('알림', '삭제 하였습니다.');
					    	},
					    	callback: function() {
					    		store.reload();
					    		
					    	}
					    });
					}
				}
			});
			
			isThare = false;
		} else {
			Ext.Msg.alert('알림', '삭제 할 데이터를 선택하세요.');
		}
		
	},
	
	onRenderer_cboStore_VAT_GBN: function(value, meta, rec) {
		var me = this;
		
		var store = me.getViewModel().getStore('storeCombo_VatFlag');
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME_FULL');
			}
		}
	},
	
	onRenderer_cboStore_VAT_FLAG: function(value, meta, rec) {
		var me = this;
		
		var store = me.getViewModel().getStore('storeCombo_VatInFlag');
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME_FULL');
			}
		}
	},

	onGetTaxbillNo: function() {	// 세금계산서번호 생성
		var me = this;
		
		var store = me.getViewModel().getStore('store_TaxbillNo');
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode
			},
			callback: function(records, op, success) {
				if (success) {
					var rTaxBillNo = records[0].get('TAXBILL_NO');
					
					me.onReg_Main(rTaxBillNo);
				}
			}
		});
	},
	
	onEdit: function(editor, context, eOpts) {
		var me = this;
		if (context.field == 'ISSUE_DATE') {
			context.record.set('ACC_FORE_DATE', context.record.get('ISSUE_DATE'))
		}
		
		context.record.set('SELECT_CHECK', true);
	},
	
	onExcel: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '세금계산서발행 리스트',
				fileName: '세금계산서발행 리스트.xlsx',
				includeSummary: true
			});
		}
	}
	
});