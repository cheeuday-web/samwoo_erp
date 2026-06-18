/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 제품별 공정 현황
 * 파  일  명 : WPR113Controller
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 제품별 공정 현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR110.WPR113Controller', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WPR113',

    rSelect: 0,
    rRecord: null,
    init: function () {
        this.control(
            {
                'WPR113 menu': {
                    show: this.onMenu_Show,
                    click: this.onMenu_Click,
                    mouseover: this.onMenu_MouseOver
                },
                'WPR113 textfield': {
                    keypress: this.onKeyPress
                },
                'WPR113 button': {
                    click: this.onClick_Btn
                },
                'WPR113 #grid_01': {
                    select: 'onSelect'
                },
				'WPR113 fieldset combo': {
	                change: this.onChange,
	            },
            }
        );
		
		this.onSetCombo01(); // 계정
        this.onSetCombo02(); // 대분류
				
    },
	onChange: function (field, record) {
	        var me = this;

	        var fValue = field.getValue();

	        switch (field.itemId) {
	            case 'combo_01': {
	                // 대분류
	                // field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
	                me.getView().down('#combo_02').setValue(null);
	                me.getView().down('#combo_03').setValue(null);
	                me.onSetCombo03(field.getValue());
	                break;
	            }
	            case 'combo_02': {
	                // 중분류
	                // field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
	                me.getView().down('#combo_03').setValue(null);
	                me.onSetCombo04(me.getView().down('#combo_01').getValue(), field.getValue());
	                break;
	            }

	            case 'combo_04': // 소분류
	            case 'combo_05': {
	                // 사용구분
	                // field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
	                break;
	            }
	        }
	    },
	onSetCombo01: function () {
        var me = this;

        var store = me.getViewModel().getStore('storeCombo_01');
        store.load({
            params: {
                TAC_CODE: 'A0405',
                DR_CR_FLAG: '0',
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo02: function () {
        var me = this;

        var store = me.getViewModel().getStore('storeCombo_02');
        store.load({
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },
		
    onSetCombo03: function (ITEM_KIND1) {
        var me = this;

        var store = this.getViewModel().getStore('storeCombo_03');
        store.load({
            params: {
                ITEM_KIND1: ITEM_KIND1,
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo04: function (ITEM_KIND1, ITEM_KIND2) {
        var me = this;

        var store = this.getViewModel().getStore('storeCombo_04');
        store.load({
            params: {
                ITEM_KIND1: ITEM_KIND1,
                ITEM_KIND2: ITEM_KIND2,
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },
    onSet_cboStore_Plant: function() {
		var me = this;
		var store = this.getViewModel().getStore('storeCombo_Factory');
		store.load({
			params: {
				SYS_ID: window.localStorage.getItem('sysId'),
				LANG_CD: window.localStorage.getItem('lang'),
				CODE_ID1: '131'
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().down('#cbo_Factory').setStore(store);
					me.getView().down('#cbo_Factory').setValue(store.getAt(0));

				}
			}
		});
	},

	onView: function () {
        var me = this,
            grid = me.getView().down('#grid_01'),
            store = me.getViewModel().getStore('gridStore_01');
            
	        var store2 = me.getViewModel().getStore('gridStore_02');
			store2.loadData([]);    // 빈 배열로 로드
	        var store3 = me.getViewModel().getStore('gridStore_03');
			store3.loadData([]);    // 빈 배열로 로드
							
            FACTORT_CODE = me.getView().down('#cbo_Factory').getValue(),
	        ACCOUNT = me.getView().down('#cbo_Account').getValue(),
	        ITEM_KIND1 = me.getView().down('#combo_01').getValue(),
	        ITEM_KIND2 = me.getView().down('#combo_02').getValue(),
	        ITEM_KIND3 = me.getView().down('#combo_03').getValue(),
	        LOT_NO = me.getView().down('#cbo_Lot').getValue(),
	        ROHS = me.getView().down('#cbo_RoHS').getValue(),
        
	        MATERIAL_CODE = me.getView().down('#txtMaterialCode').getValue(),
            MATERIAL_NAME = me.getView().down('#txtMaterialName').getValue(),
            MATERIAL_SPEC = me.getView().down('#txtMaterialSpec').getValue(),
            MANU_FACTORY = me.getView().down('#txtManuFactory').getValue(),
            PART_NO = me.getView().down('#txtPartNo').getValue(),
            DRAWING_NO = me.getView().down('#txtDrawingNo').getValue();
            
            SEARCHITEM = me.getView().down('#tf_Search').getValue();
			SETTING_SEARCH = me.getView().down('#ck_NoShow').getValue()==true ? '1' : '0';
			
        store.load({
            params: {
                FACTORY_CODE: FACTORT_CODE,
                ACCOUNT: ACCOUNT,
                ITEM_KIND1: ITEM_KIND1,
                ITEM_KIND2: ITEM_KIND2,
                ITEM_KIND3: ITEM_KIND3,
                LOT_NO: LOT_NO,
                ROHS: ROHS,
                MATERIAL_CODE: MATERIAL_CODE,
                MATERIAL_NAME: MATERIAL_NAME,
                MATERIAL_SPEC: MATERIAL_SPEC,
                MANU_FACTORY: MANU_FACTORY,
                PART_NO: PART_NO,
                DRAWING_NO: DRAWING_NO,
                SEARCHITEM : SEARCHITEM,
				SETTING_SEARCH : SETTING_SEARCH
            },
	        callback: function (records, op, success) {
	            if (success) {
	
	                grid.getSelectionModel().select(me.rSelect);
	            }
	        }
        });
    },
    
    onView_02: function (rec) {
    	var me = this;
		
        var grid = me.getView().down('#grid_02');
        var store = me.getViewModel().getStore('gridStore_02');
		
		store.clearData();
		
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                MATERIAL_CODE: rec.get('MATERIAL_CODE'),
            },
            callback: function (records, op, success) {
                if (success) {

                }
            }
        });

    },

    onView_03: function (rec) {
    	var me = this;

        var grid = me.getView().down('#grid_03');
        var store = me.getViewModel().getStore('gridStore_03');
		store.clearData();
		

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                MATERIAL_CODE: rec.get('MATERIAL_CODE'),
            },
            callback: function (records, op, success) {
                if (success) {

                }
            }
        });

    },
    
    onSelect: function (rowModel, record, index, eOpts) { //검사항목명 선택시 나오는 대분류 중분류
        var me = this;

        me.rSelect = index;
		me.rRecord = record;
		
        me.onView_02(record);
        me.onView_03(record);
    },
    
	onKeyUp_Search: function (field, event) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},
	
    onMenu_Show: function (menu, item) {
        var me = this,
            btn = menu.up('button');

        if (!btn || !btn.ytype) {
            return;
        }

        me.rClickField = false;
    },

    onMenu_Click: function (menu, item) {
        var me = this,
            btn = menu.up('button');

        if (!btn || !btn.ytype) {
            return;
        }

        if (item && item.xtype == 'textfield') {
            me.rClickField = item;
        }
    },

    onMenu_MouseOver: function (menu, item) {
        var me = this,
            btn = menu.up('button');

        if (!btn || !btn.ytype) {
            return;
        }

        if (me.rClickField) {
            me.rClickField.focus();
            return;
        }
    },

    onClick_Btn: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_Search': { // 검색
                me.onView_SearchField(btn);
                break;
            }
            case 'btn_SearchReset': { // 초기화
                me.onReset_SearchField(btn);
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
			case 'btn_MoveSetting': {
                me.onbtn_MoveSetting(btn); // 선택사항 초기화
                break;
            }
        }
    },

    onKeyPress: function (field, event, options) {
        var me = this,
            btn = me.getView().down('#btn_Search');

        if(event.getKey() == event.ENTER){
			var btn = me.getView().down('#btn_Search');
			this.onView_SearchField(btn);
        }
    },

    onView_SearchField: function (btn) {
        var me = this;
       
        var search1 = me.getView().down('#txtMaterialCode').getValue()
		,	search2 = me.getView().down('#txtMaterialName').getValue()
		,	search3 = me.getView().down('#txtMaterialSpec').getValue()
		,	search4 = me.getView().down('#txtManuFactory').getValue()
		,	search5 = me.getView().down('#txtPartNo').getValue()
		,	search6 = me.getView().down('#txtDrawingNo').getValue()
		;
		
		if (search1 || search2 || search3 || search4|| search5 || search6) {			
			btn.up('button').setText('검색어 설정됨');
		} else {
			btn.up('button').setText('검색어');
		}
		
		var menu = btn.up('toolbar').ownerCt;
		menu.hide();

		me.onView();
    },

    onReset_SearchField: function (btn) {
        var me = this;

        btn.up('button').setText('검색어');

        me.getView().down('#txtMaterialCode').setValue('');
		me.getView().down('#txtMaterialName').setValue('');
		me.getView().down('#txtMaterialSpec').setValue('');
		me.getView().down('#txtManuFactory').setValue('');
		me.getView().down('#txtPartNo').setValue('');
		me.getView().down('#txtDrawingNo').setValue('');
    },
	onbtn_MoveSetting: function (btn) {
		var me = this;

        if (!me.rRecord) {
            Ext.Msg.alert('알림', '품목을 선택하세요.');
            return;
        }

        var tabPanel = Ext.getCmp('ContentPanel');

        var tree = Ext.ComponentQuery.query('Tree')[0];
        var store = tree.getStore();

        var childNode = store.findRecord('viewType', 'WPR111');
		
        if (!childNode) {
            var xtype = onCreateTap('WPR111', '제품별 공정설정');
            tabPanel.getActiveTab().getController().onView2(me.rRecord);
            return;
        }

        var parentNode = store.findRecord('id', childNode.get('MOCODE'));
        parentNode.expand(false, function (aoChildren) {
            tree.getSelectionModel().select(childNode);
            iPlusERP.getApplication().getController('Root').onCallTreeDoublClick(childNode);
            tabPanel.getActiveTab().getController().onView2(me.rRecord);
        });

    },
    onView_OptionField: function (btn) {
        var me = this;
        
        var opt1 = me.getView().down('#cbo_Account').getValue();
        var opt2 = me.getView().down('#combo_01').getValue();
        var opt3 = me.getView().down('#combo_02').getValue();
        var opt4 = me.getView().down('#combo_03').getValue();
        var opt5 = me.getView().down('#cbo_Lot').getValue();
        var opt6 = me.getView().down('#cbo_RoHS').getValue();
		
		if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6) {			
			btn.up('button').setText('선택사항 설정됨');
		} else {
			btn.up('button').setText('선택사항');
		}
		
		var menu = btn.up('toolbar').ownerCt;
		menu.hide();
		
		me.onView();
    },

    onReset_OptionField: function (btn) {
        var me = this;

        btn.up('button').setText('선택사항');

        me.getView().down('#cbo_Account').setValue(gFactoryCode);
        me.getView().down('#combo_01').setValue(gFactoryCode);
        me.getView().down('#combo_02').setValue(gFactoryCode);
        me.getView().down('#combo_03').setValue(gFactoryCode);
        me.getView().down('#cbo_Lot').setValue(gFactoryCode);
        me.getView().down('#cbo_RoHS').setValue(gFactoryCode);
    },

    onClearTrigger: function (field) {
        var me = this;

        field.setValue('');
    },
});