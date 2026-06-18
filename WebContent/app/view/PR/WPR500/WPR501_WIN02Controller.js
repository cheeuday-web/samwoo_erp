Ext.define('iPlusERP.controller.PR.WPR500.WPR501_WIN02Controller', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR501_WIN02Controller',
	
    pCtrl: false, 		// 호출한 부모 컨트롤
    pLocation: false, 	// 호출한 부모 위치
    pParam1: false,		// 공정별 실적 Record
    pParam2: false,		// 실적등록인지 입고등록인지 구분. 실적등록일 경우 입고 제어 안되야함.
    
	init: function() {
		this.control(
			{
				'WPR501_WIN02': {
					show: this.onShow
				},
				'WPR501_WIN02 button': {
					click: this.onBtnClick
				}
			}
		);
	},
	
	onShow: function() {
		var me = this,
			form = me.getView().down('#form_01').getForm(),
			grid = me.getView().down('#grid_01');
		
		me.onView();
	},
	
	onView: function() {
		var me = this,
			form = me.getView().down('#form_01').getForm();
		
		form.loadRecord(me.pParam1);
		me.onView_grid();
	},
		
	onView_grid: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = this.getViewModel().getStore('gridStore_01'),
			factory_code = me.pParam1.get('FACTORY_CODE'),
			item_code = me.pParam1.get('ITEM_CODE'),
			order_no = me.pParam1.get('ORDER_NO'),
			order_histno = me.pParam1.get('ORDER_HISTNO'),
			order_seqno = me.pParam1.get('ORDER_SEQNO'),
			prod_seq = me.pParam1.get('PROD_SEQ');
		
		store.load({
			params: {
				FACTORY_CODE: factory_code,
				ITEM_CODE: item_code,
				ORDER_NO: order_no,
				ORDER_HISTNO: order_histno,
				ORDER_SEQNO: order_seqno,
				PROD_SEQ: prod_seq
			},
			callback: function(records, op, success) {
				if (success) {
					me.onSetDisabledBtn(true);
					
					if (records.length == 0) {
						me.getView().down('#btn_Lot').setDisabled(false);
						
					} else {
						me.getView().down('#GOOD_QTY').setEditable(false);
						me.getView().down('#btn_Lot').setDisabled(true);
						me.getView().down('#btn_onLabel').setDisabled(false);
					}
				}
			}
		});
	},
	
	onLot_create: function() {
		var me = this,
			store = this.getViewModel().getStore('getMaxLotNo'),
			factory_code = me.pParam1.get('FACTORY_CODE'),
			item_code = me.pParam1.get('ITEM_CODE'),
			form = me.getView().down('#form_01').getForm(),
			good_qty = form.findField('GOOD_QTY').getValue(),
			totalRowCnt, lotNo, maxLotNo, newNum, inputQty, editFlag;
		
		me.onClearGrid();
		
		if (!good_qty || good_qty == 0) {
			Ext.Msg.alert('알림', '합격량을 입력하세요.');
			return;
		}
				
		store.load({
			params: {
				FACTORY_CODE: factory_code
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length > 0) {
						maxLotNo = Number(records[0].get('MAX_LOT_NO'));
						
						for (var i=0; i<good_qty; i++) {
							if (maxLotNo == 0) {
								maxLotNo = maxLotNo + (i+1);
							} else {
								maxLotNo = maxLotNo + 1;
							}
							
							newNum = '00000' + maxLotNo;
							lotNo = records[0].get('LOT_NO') + newNum.substring(newNum.length, newNum.length -5);
							me.addRow(lotNo, maxLotNo);
						}
						
						me.onSetDisabledBtn(false);
						me.getView().down('#btn_Lot').setDisabled(true);
					}
				}
			}
		});
	},
	
	onClearGrid: function() {
		var me = this;
		
		this.getViewModel().getStore('gridStore_01').removeAll();
		this.getViewModel().getStore('gridStore_01').clearData();
	},
	
	onSetDisabledBtn: function(bool) {
		var me = this;
		
		me.getView().down('#btn_onReg').setDisabled(bool);
	},
	
	addRow: function(newLotNo, newLotSeq) {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			record = {
				PRINT_FLAG: 0,
				LOT_NO: newLotNo,
				LOT_SEQ: newLotSeq,
				INPUT_QTY: 1,
				OPMAN_CODE: gUserId
			};
		
		store.add(record);
	},
	
	onReg: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			form = me.getView().down('#form_01').getForm(),
			item_code = form.findField('ITEM_CODE').getValue(),
			good_qty = form.findField('GOOD_QTY').getValue(),
			factory_code = me.pParam1.get('FACTORY_CODE'),
			prodplan_date = me.pParam1.get('PRODPLAN_DATE'),
			prodplan_seq = me.pParam1.get('PRODPLAN_SEQ'),
			prod_seq = me.pParam1.get('PROD_SEQ'),
			record, total_input_qty = 0;
		
		for (var i=0; i<store.getCount(); i++) {
			record = store.getAt(i);
			
			total_input_qty += record.get('INPUT_QTY');
			
			if (!record.get('FACTORY_CODE')) {
				record.set('FACTORY_CODE', factory_code);
				record.set('ITEM_CODE', item_code);
				record.set('PRODPLAN_DATE', prodplan_date);
				record.set('PRODPLAN_SEQ', prodplan_seq);
				record.set('PROD_SEQ', prod_seq);
				record.set('GOOD_QTY', good_qty);
			}
			
			if (record.dirty) {
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
				me.pCtrl.onView_grid02();
				me.onView();
			},
			failure: function() {
				Ext.Msg.alert('시스템', 'LOT를 적용하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},
	
	onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_Lot': {
				me.onLot_create();
				break;
			}
			case 'btn_onReg': {
				me.onReg();
				break;
			}
			case 'btn_Close': {
				me.onClose();
				break;
			}
		}
	},
	
	// 닫기
	onClose: function() {
		var me = this;
		
		me.getView().close();
	}
});