Ext.define('iPlusERP.controller.MA.WMA600.WMA642_CT', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WMA642_CT',
    
    init: function() {
		this.control(
			{
				'WMA642_VW': {
					
				},
				'WMA642_VW textfield': {
					keyup : this.onKeyUP,
				},
				'WMA642_VW button': {
					click: this.onBtnClick
				},
				'WMA642_VW grid': {
					click: this.onBtnClick
				},
			}
		);
		
		this.onSetCombo_Factory();
		this.onSetPanel_MaterialFlag();
		this.onSetPanel_Warehouse();
	},
	
	onView: function() {
		const me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			factory_code	= me.getView().down('#cboFactory').getValue(),
			search_date		= Ext.util.Format.date(me.getView().down('#df_Search_Date').getValue(), 'Y'),
			search_name		= me.getView().down('#tf_Search').getValue(),
			material_flag 	= me.getView().lookup('cbg_01').getValue(),
			warehouse_code 	= me.getView().lookup('cbg_02').getValue();

		store.load({
			params: {
				FACTORY_CODE	: factory_code,
				SEARCH_DATE		: search_date,
				SEARCH_NAME		: search_name,
				MATERIAL_FLAG	: (material_flag.chk_01) ? material_flag : '',
				WAREHOUSE_CODE	: (warehouse_code.chk_02) ? warehouse_code : '',
				OPMAN_CODE		: gUserId
			},
			callback: function(records, op, success) {
				if (success) {
					grid.getView().refresh();
				}
			}
		});
	},
	
	onReg: function() {
		const me = this;
		const grid = me.getView().down('#grid_01');
		const store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords();
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			if (record.dirty) {	
				record.set('FACTORY_CODE', me.getView().down('#cboFactory').getValue());
				record.set('YEAR', Ext.util.Format.date(me.getView().down('#df_Search_Date').getValue(), 'Y'))
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
				
				var tmpString = '';
				for (var key in record.modified) {
					if (key.substring(0, 5) === 'VALUE') {
						tmpString = tmpString + key + ',';
					}
				}
				if (tmpString !== '') {
					tmpString = tmpString.substring(0, tmpString.length-1) //마지막 콤마 지우기
				}
				record.set('MODIFIED_COLUMN_LIST', tmpString);
			}
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장이 완료 되었습니다');
				return;
			},
			callback: function() {
				store.reload();
				return;
			}
		});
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
					me.getView().down('#cboFactory').setValue(gFactoryCode);
				}
			}
		});
	},
    /*-------------------------------------------------------------------------
	 * 이벤트명 : onSetPanel_MaterialFlag()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onSetPanel_MaterialFlag: function() { 
		var me = this;
		
		var items = [];
		
		// 품목계정 패널
		var store = this.getViewModel().getStore('panelStore_MaterialFlag');
		store.load({
			params: {
				TAC_CODE: 'A0403',  // 공통으로 품목계정 가져옴 (상품 & 자재)
				DR_CR_FLAG: '0'
			},
			callback: function(records, op, success) {
				if (success) {
					store.each(function(record, index) { // 돌면서 배열 만듬
						items.push({
    			        	boxLabel: record.get('CODE_NAME').trim(),	// text 값
    						name: 'chk_01',			// 체크된 값 가져올때 reference.name
    						margin: '0 0 -7 0',
    						//margin: (index==store.getCount()-1) ? '' : '0 0 -10 0', // panel박스에서 text값이 잘려서 나올때 적용하기
    						inputValue: record.get('CODE_ID').trim()	//value 값
				        });
					});
					me.getView().down('#panel_01').add({
//					me.getView().lookup('panel_01').add({
				    	xtype: 'checkboxgroup',
						reference: 'cbg_01',		// 체크된 값 가져올때 reference.name
						columns: 1,
						padding: '0 0 0 10',
						vertical: true,
						items: items
				    });
				}
			}
		});
		
	},	
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetPanel_Warehouse()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onSetPanel_Warehouse: function() { 
		var me = this;
		
		var items = [];

		// 품목계정 패널
		var store = this.getViewModel().getStore('panelStore_WareHouse');
		store.load({
			params: {
				FACTORY_CODE : gFactoryCode,
				TYPE_FLAG: '3'
			},
			callback: function(records, op, success) {
				if (success) {
					store.each(function(record, index) { // 돌면서 배열 만듬
						items.push({
    			        	boxLabel: record.get('WAREHOUSE_NAME').trim(),	// text 값
    						name: 'chk_02',			// 체크된 값 가져올때 reference.name
    						margin: '0 0 -7 0',
    						//margin: (index==store.getCount()-1) ? '' : '0 0 -10 0', // panel박스에서 text값이 잘려서 나올때 적용하기
    						inputValue: record.get('WAREHOUSE_CODE').trim()	//value 값
				        });
					});
					me.getView().down('#panel_02').add({
//					me.getView().lookup('panel_01').add({
				    	xtype: 'checkboxgroup',
						reference: 'cbg_02',		// 체크된 값 가져올때 reference.name
						columns: 1,
						padding: '0 0 0 10',
						vertical: true,
						items: items
				    });
				}
			}
		});
		
	},
	
	onKeyUP: function(field, event, options) {
		var me = this;
		
		switch (field.itemId) {
			case 'tf_Search' :
				if (event.getKey() == event.ENTER){
		            me.onView();
		        }
				break;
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
				me.onSet_Search_DATE('l');
				break;
			}
			case 'btn_ArrowRight': {
				me.onSet_Search_DATE('r');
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
			case 'btn_OptionApply02': {
				me.onView_OptionField02(btn); // 품목계정 적용
				break;
			}
			case 'btn_OptionReset02': {
				me.onReset_OptionField02(btn); // 품목계정 초기화
				break;
			}
			case 'btn_OptionApply03': {
				me.onView_OptionField03(btn); // 창고 적용
				break;
			}
			case 'btn_OptionReset03': {
				me.onReset_OptionField03(btn); // 창고 초기화
				break;
			}
		}
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView_OptionField()
	 * 내용설명 : 회사명 적용
	 *-------------------------------------------------------------------------*/
	onView_OptionField: function (btn) {
		var me = this;

		var opt1 = me.getView().down('#cboFactory').getValue()

		if (opt1) {
			btn.up('button').setText('회사명 설정됨');
		} else {
			btn.up('button').setText('회사명');
		}

		var menu = btn.up('toolbar').ownerCt;
		menu.hide();

		me.onView();
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReset_OptionField()
	 * 내용설명 : 회사명 초기화
	 *-------------------------------------------------------------------------*/
	onReset_OptionField: function (btn) {
		var me = this;

		btn.up('button').setText('선택사항');

		me.getView().down('#cboFactory').setValue(gFactoryCode);
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView_OptionField02()
	 * 내용설명 : 품목계정 적용
	 *-------------------------------------------------------------------------*/
	onView_OptionField02: function (btn) {
		var me = this;

		var opt1 = me.getView().down('#panel_01').getValue()

		if (opt1) {
			btn.up('button').setText('품목계정 설정됨');
		} else {
			btn.up('button').setText('품목계정');
		}

		var menu = btn.up('toolbar').ownerCt;
		menu.hide();

		me.onView();
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReset_OptionField02()
	 * 내용설명 : 품목계정 초기화
	 *-------------------------------------------------------------------------*/
	onReset_OptionField02: function (btn) {
		var me = this;

		btn.up('button').setText('품목계정');

		me.getView().down('#panel_01').setValue('');
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView_OptionField03()
	 * 내용설명 : 창고 적용
	 *-------------------------------------------------------------------------*/
	onView_OptionField03: function (btn) {
		var me = this;

		var opt1 = me.getView().down('#panel_02').getValue()

		if (opt1) {
			btn.up('button').setText('창고 설정됨');
		} else {
			btn.up('button').setText('창고');
		}

		var menu = btn.up('toolbar').ownerCt;
		menu.hide();

		me.onView();
	},

	/*-------------------------------------------------------------------------
	 * 이벤트명 : onReset_OptionField03()
	 * 내용설명 : 창고 초기화
	 *-------------------------------------------------------------------------*/
	onReset_OptionField03: function (btn) {
		var me = this;

		btn.up('button').setText('창고');

		me.getView().down('#panel_02').setValue('');
	},
	
	onSet_Search_DATE: function(inr) {
		var me = this
		,	search_date
		, 	new_search_date;
		var grid = me.getView().down('#grid_01');
		
		if (inr == 'l' || inr == 'r') {
			search_date = me.getView().down('#df_Search_Date').getValue();
			
			if (inr == 'l') {
				new_search_date = Ext.Date.add(search_date, Ext.Date.YEAR, -1);
			} else if (inr == 'r') {
				new_search_date = Ext.Date.add(search_date, Ext.Date.YEAR, 1);
			}
			
			me.getView().down('#df_Search_Date').setValue(new_search_date);
			grid.headerCt.getHeaderAtIndex(10).ownerCt.setText((new_search_date.getFullYear()).toString() + '년도');
		}
	},
	
	onRenderer_UPRICE: function(value, metaData, record, rowIndex, colIndex, store, view) {
		return (value == 0) ? '' : Ext.util.Format.number(value, '0,000.0');
	},
	
	onExcel: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			excelArray = [], win;
		
		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '데이터가 없습니다.');
			return;
		}

		grid.excelTitle = '수불현황(자재)';
		
		me.doExport({
			type: 'xlsx',
			title: grid.excelTitle,
			fileName: grid.excelTitle + '.xlsx',
			onlyExpandedNodes: true,
			showSummary: false
		});
	},
});