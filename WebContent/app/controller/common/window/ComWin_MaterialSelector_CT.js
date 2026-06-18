Ext.define('iPlusERP.view.common.window.ComWin_MaterialSelector_CT', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.ComWin_MaterialSelector_CT',
	
	pCtrl: false,
	pLocation: false,
	pFuncSort: false,
	pItemCode:false,
	init: function () {
        this.control(
			{
				'ComWin_MaterialSelector': {
					boxready: 'onBoxReady'
				},
			}
		);	
	},
	
	onBoxReady: function () {
		var me = this;

		if (me.pFuncSort == 'MultiAdd') {
			me.getView().down('#btn_onAdd').setText(replaceLocale('추가'));
			
		} else if (me.pFuncSort == 'OneSelect') {
			me.getView().down('#btn_onAdd').setText(replaceLocale('선택'));
		}
		
		if(me.pItemCode){
			me.getView().down('#tf_ITEM_CD').setValue(me.pItemCode);
			me.onBtn_onView(me.getView().down('#btn_onView'));
		}		
		me.onBtn_onViewKind(me.getView().down('#btn_onViewKind'));
	},
	
	onBtn_onViewKind: function(btn) {
		var me = this;
		
		var store = Ext.create('Ext.data.TreeStore', {
            type: 'tree',
            rootVisible: false,
            root: {
                expanded: true,
                text: '전체'
            },			
			autoLoad: false,
			fields: [
				{name: 'USE_YN', type: 'bool'}
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/window/jvComWin_MaterialSelector_01_LIST',
                },
                extraParams: {
					SYS_ID: gSysId,
					COMP_CD: gCompCd,
					LANG_CD: window.localStorage.getItem('lang'),
					KIND_NM: me.getView().down('#tf_KIND_NM').getValue()
                },
				reader: {
					type: 'json',
					rootProperty: 'children'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				}
			}
		});
		me.getView().down('treepanel').setStore(store);
	},

	onBtn_onView: function(btn) {
		var me = this;
		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();
		var smKind = (me.getView().down('treepanel')).getSelectionModel().getSelection()[0];
		
		store.removeAll();
		store.load({
			params: {
				SYS_ID: gSysId,
				COMP_CD: me.getView().down('#cbo_ESAOGMG').getValue(),
				LANG_CD: window.localStorage.getItem('lang'),
				ITEM_CD: me.getView().down('#tf_ITEM_CD').getValue(),
				ITEM_NM: me.getView().down('#tf_ITEM_NM').getValue(),
				SPEC: me.getView().down('#tf_SPEC').getValue(),
				CATE_LVL: smKind ? smKind.get('CATE_LVL') : '',
				CATE_CD: smKind ? smKind.get('CATE_CD') : '',
				PRC_YN: me.getView().down('#cb_PRC_YN').getValue() == '1' ? 'Y' : 'N'
			},
			callback: function(records, operation, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					grid.getView().refresh();
				}
			}
		});
	},
	
	onKeyUp_Search: function (field, event, options) {
		if(event.getKey() == event.ENTER){
            this.onBtn_onView(this.getView().down('#btn_onView'));
        }
	},	
	
	//가운데 품목목록에서의 추가시 사용했던 함수
	onBtn_onAdd: function() {
		var me = this;
		var store = me.getViewModel().getStore('gridStore_02');
		
		var records = [];
		store.each(function(record, index) { //dirty 제거
			if (record.get('SELECT_FLAG')) {
				var tmp = record.copy(null);
				tmp.set('SELECT_FLAG', false);
				records.push(tmp.copy(null));
			}
		})
		if (records.length == 0) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('선택한 내용이 없습니다.'))
			return;
		}
		
		if (me.pFuncSort == 'MultiAdd') {
			me.pCtrl.onSet_Material(me.pLocation, records);
			
		} else if (me.pFuncSort == 'OneSelect') {
			me.pCtrl.onSet_Material(me.pLocation, records);
			me.getView().close();
		}
	},
	
	//우측 선택품목에서 추가시 사용하는 함수
	onBtn_onAdd2: function() {
		var me = this;
		var store = me.getViewModel().getStore('gridStore_03');
		
		var records = [];
		store.each(function(record, index) { //dirty 제거
			if (record.get('SELECT_FLAG')) {
				var tmp = record.copy(null);
				tmp.set('SELECT_FLAG', false);
				records.push(tmp.copy(null));
			}
		})
		if (records.length == 0) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('선택한 내용이 없습니다.'))
			return;
		}
		
		if (me.pFuncSort == 'MultiAdd') {
			me.pCtrl.onSet_Material(me.pLocation, records);
			
		} else if (me.pFuncSort == 'OneSelect') {
			me.pCtrl.onSet_Material(me.pLocation, records);
			me.getView().close();
		}
	},
	
	onBtn_Clear: function(btn) {
		var me = this;
		var store = me.getViewModel().getStore('gridStore_02')
		,	selectedStore = me.getViewModel().getStore('gridStore_03');
		
		selectedStore.removeAll();
		store.each(function(record, index) {
			record.set('SELECT_FLAG', false);
		})
	},

	onHeaderCheckChange_grid: function(column, checked, e, eOpts) {
		var me = this;

		var store = column.up('grid').getStore();
		var selectedStore = me.getViewModel().getStore('gridStore_03');

		let ckRecords = [];
		if (checked) {
			let isThere = false;
			store.each(function(record) {
				if (record.get('SELECT_FLAG')) {
					let findRecord = selectedStore.findRecord('ITEM_CD', record.get('ITEM_CD'));
					if (!findRecord) {
						ckRecords.push(record);
					} else {
						isThere = true;
					}
				}
			});

			selectedStore.add(ckRecords);

			if (isThere) {
				showToast(replaceLocale('알림'), replaceLocale('중복건은 자동 제외됩니다.'));
			}
		} else {
			store.each(function(record) {
				if (!record.get('SELECT_FLAG')) {
					let findRecord = selectedStore.findRecord('ITEM_CD', record.get('ITEM_CD'));
					if (findRecord) {
						ckRecords.push(findRecord);
					}
				}
			});

			selectedStore.remove(ckRecords);
		}
	},
	
	onCheckChange_grid: function(column, rowIndex, checked, record) {
		var me = this;
		var store = column.up('grid').getStore();
		var selectedStore = me.getViewModel().getStore('gridStore_03');
		
		if (checked) {
			if (me.pFuncSort == 'OneSelect') {
				selectedStore.removeAll();
			}

			let findRecord = selectedStore.findRecord('ITEM_CD', record.get('ITEM_CD'));
			if (!findRecord) {
				selectedStore.add(record);
			} else {
				showToast(replaceLocale('알림'), replaceLocale('중복건은 제외됩니다.'));
			}
		} else {
			let findRecord = selectedStore.findRecord('ITEM_CD', record.get('ITEM_CD'));
			if (findRecord) {
				selectedStore.remove(findRecord);
			}

			// var selectedRecordIdx = selectedStore.indexOf(record);
			// if (selectedRecordIdx >= 0) {
			// 	selectedStore.removeAt(selectedRecordIdx);
			// }
		}
		
		if (me.pFuncSort == 'MultiAdd') {
			//
			
		} else if (me.pFuncSort == 'OneSelect') {
			
			if (checked) {
				store.each(function(record, index) {
					if (index != rowIndex) {
						record.set('SELECT_FLAG', false);
					}
				})
			}
		}
	},
	
	onRemove_Line: function(grid, rowIndex, colIndex, item, e, record) {
		var me = this;
		var selectedStore = grid.getStore();
		var store = me.getViewModel().getStore('gridStore_02');
		
		var recordIdx = store.indexOf(record);
		if (recordIdx >= 0) {
			store.getAt(recordIdx).set('SELECT_FLAG', false);
		}
		
		selectedStore.remove(record);
	},
	
	onClick_Search: function (btn){ //, event, options) { //onKeyUp_Search() -> textfield의 enter에 적용된 기능을 버튼클릭으로 적용시킴.
		var me = this;
		
		const field = me.getView().down('#tf_KIND_NM');
		const treepanel = field.up('treepanel');
		const store = treepanel.getStore();

//		if(event.getKey() != event.ENTER){ //Enter일 경우에만 동작
//			return;
//		}

		if (field.value.length == 0) {
			me.searchIndex = 0;
			treepanel.getView().refreshView(); //refresh 및 scroll 초기화
			return;
		}

		if (field.value != me.searchStr) { 
			me.searchStr = field.value;
			me.searchIndex = 0;
			treepanel.getView().refreshView(); //refresh 및 scroll 초기화
		}

		store.getRootNode().findChildBy(function (child) {
			child.findChildBy(function (child2) {
				child2.collapse();
				child2.findChildBy(function (child3) {
					if (new RegExp(field.value, 'gi').test(child3.data.text)) {
						child3.parentNode.expand();
					}
				});
			});
		});

		const findRecord = store.findRecord('text', new RegExp(field.value, 'gi'), me.searchIndex);
		if (!findRecord) {
			if (me.searchIndex == 0) {
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('검색결과가 없습니다.'));
				return;
			}
			me.searchIndex = 0;
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('더이상 검색결과가 없습니다.'));
			return;
		}
		treepanel.setSelection(findRecord);
		me.searchIndex = store.indexOf(findRecord) + 1;	
		treepanel.getView().focusRow(me.searchIndex); //해당 위치로 스크롤 이동
		field.focus();
	},
	onRenderer_Search: function(value) {
		var me = this;
		
		var searchString = me.getView().down('#tf_KIND_NM').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
	},
	strMarkRedPlus: function(search, subject) {
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
    },
    
    isExpanded: false,
    onBtn_ExpandedTree: function(btn) {
    	var me = this;
    	const treepanel = me.getView().down('treepanel');
    	const store = treepanel.getStore();
    	
    	if (store.getCount() == 0) {
    		return;
    	}
    	
    	if (me.isExpanded) {
    		treepanel.collapseAll();
    		me.isExpanded = false
    		btn.setText(replaceLocale('Tree펼치기'));
    	} else {
    		treepanel.expandAll();
    		me.isExpanded = true
    		btn.setText(replaceLocale('Tree접기'));
    	}
    },
	
	onBtn_onClose: function(btn) {
		var me = this;
		me.getView().close();
	},
	
	checkChange_PRC_YN: function(field, newValue, oldValue) {
		var me = this;
		var grid = me.getView().down('#grid_02');
		
		//조회할 때 cb_TO_USE_YN의 값을 셋팅하면, checkChange_BillTo()가 호출되어 아래로직이 자동으로 동작됨.
		if (field.itemId == 'cb_PRC_YN') {
			
			if (newValue == true) { //단가 보이기
				grid.columnManager.getHeaderByDataIndex('ITEM_PRICE').setHidden(false);

			} else { //단가 가리기
				grid.columnManager.getHeaderByDataIndex('ITEM_PRICE').setHidden(true);
			}
		}
	},	
});
