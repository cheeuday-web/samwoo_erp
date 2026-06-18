Ext.define('iPlusERP.view.CO.WCO200.WCO204Controller', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.WCO204',
	
	rRecord: false,
	
	searchIndex: 0,
	searchIndexArr: [], //계정명 검색에 사용되는 변수. index 배열
	searchStr: '',		//검색한 문자열

	init: function () {
        this.control(
			{
				'WCO204': {
					boxready: 'onBoxReady'
				},
				'WCO204 treepanel': {
					select: 'onSelect'
				}
			}
		);	
	},
	
	onBoxReady: function () {
		var me = this;

	},

	onBoxReady_ToolBar: function (toolbar) {
		var me = this;

		var store = Ext.create('Ext.data.Store', {		
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CommonToolbar_Auth',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});
		
		store.load({
			params: {
				USERID: gUserId,
				MODULE_ID: (me.getViewModel().get('MODULE_ID')) ? me.getViewModel().get('MODULE_ID') : '',
				FORM_ID: (me.getViewModel().get('FORM_ID')) ? me.getViewModel().get('FORM_ID') : ''
			},
			callback: function(records, op, success) {
				if (success) {
					
					if (records.length == 0) {
						return;
					}

					// 신규 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK01_FLAG') == '1' && records[0].get('DEFAULT_CHECK01') == '1') {
						me.getView().down('#onAdd').setHidden(false); 
					}
					
					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false); 
						me.onView();
					} 
					
					// 저장 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK03_FLAG') == '1' && records[0].get('DEFAULT_CHECK03') == '1') {
						me.getView().down('#onReg').setHidden(false); 
					} 
					
					// 삭제 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK04_FLAG') == '1' && records[0].get('DEFAULT_CHECK04') == '1') {
						
					}
					
					// 인쇄 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK05_FLAG') == '1' && records[0].get('DEFAULT_CHECK05') == '1') {
						
					}
					
					// 엑셀 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK06_FLAG') == '1' && records[0].get('DEFAULT_CHECK06') == '1') {
						
					} 
				}
			}
		});	
	},

	onView: function () {
		var me = this;

		var store = Ext.create('Ext.data.TreeStore', {
            type: 'tree',
            rootVisible: false,
            root: {
                expanded: true,
                text: replaceLocale('전체')
            },			
			autoLoad: false,
			fields: [
				{name: 'USE_YN', type: 'bool'},
				{name: 'DELETE', type: 'bool'}
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO204_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO204_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO204_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO204_01_IUD'
                },
                extraParams: {
					SYS_ID: gSysId,
					LANG_CD: window.localStorage.getItem('lang')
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

	onSelect: function (rowModel, record, index, eOpts) {
		var me = this;

		me.rSelect = index;
		me.rRecord = record;
	},

	onChange_Search: function (field, value) {
		var me = this;

		var grid = me.getView().down('treepanel');
    	var store = grid.getStore();

		me.filterStore(value, store);
	},

	onExpandAll: function () {
		var me = this;

		var tree = me.getView().down('treepanel');
		tree.view.getEl().mask('Expanding tree...');

        tree.expandAll(function() {
            tree.view.getEl().unmask();
        });
	},

	onCollapseAll: function () {
		var me = this;

		var tree = me.getView().down('treepanel');
		tree.collapseAll(function () {});
	},

	onAdd: function (btn) {
		var me = this;

		if (!me.rRecord) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('분류를 선택하세요.'));
			return;
		}

		if (me.rRecord.data.CATE_LVL == 3) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('3레벨 이상의 노드는 추가할 수 없습니다.'));
			return;
		}

		const tree = me.getView().down('treepanel');
		const store = tree.getStore();

		const record = {			
			text: '&nbsp;',
			parentId: me.rRecord.data.CATE_CD,
			id: '',
			UP_CATE_CD: me.rRecord.data.CATE_CD,
			CATE_CD: '',
			CATE_LVL: Number(me.rRecord.data.CATE_LVL) + 1,
			CATE_NM: '',
			CATE_EN_NM: '',
			leaf: Number(me.rRecord.data.CATE_LVL) == 2 ? true : false,
			iconCls: Number(me.rRecord.data.CATE_LVL) == 2 ? 'x-fas fa-file' : null,
			USE_YN: true
		}

		me.rRecord.appendChild(record);
		me.rRecord.expand();
	},

	onReg: function (btn) {
		var me = this;

		const tree = me.getView().down('treepanel');
		const store = tree.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {  
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경한 내역이 없습니다.'));
			return ;
		}

		let records = [];
		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (!record.get('CATE_CD')) {
				record.parentNode.expand();
				onCellEditFocus2(i, 'CATE_CD', tree); 
				return;
			}
			
			if (!record.get('CATE_NM')) {
				record.parentNode.expand();
				onCellEditFocus2(i, 'CATE_NM', tree); 
				return;
			}
			
			if (!record.get('CATE_EN_NM')) {
				record.parentNode.expand();
				onCellEditFocus2(i, 'CATE_EN_NM', tree); 
				return;
			}

			if (record.dirty) {
				record.set('SYS_ID', gSysId);
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
				records.push(record.data);
			}
		}

		var isThere = false;
		var overlapCode = [];
		for (var i in records) {
			if (!records[i].STS) {
				Ext.Ajax.request({
					url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO204_01_GET_CATE_CD',
					async: false,
					params: { 
						CATE_CD: records[i].CATE_CD
					},
					success: function (response) {
						var obj = JSON.parse(response.responseText);
						
						if (Number(obj[0].CNT) > 0) {
							overlapCode.push(records[i].CATE_CD);
						}
					},
					failure : function(){
						isThere = true;
						return;
					}
				});
			}
		}

		if (isThere) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('분류코드 중복체크중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'));
			return;
		}

		if (overlapCode.length > 0) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale(overlapCode.toString() + ' 분류코드가 이미 존재합니다.'));
			return;
		}
		
		store.sync({
			success: function () { 
				showToast(replaceLocale('알림'), replaceLocale(btn.text + ' 하였습니다.'));
				me.onView();
			}
		});
	},

	onKeyUp_Search: function (field, event, options) {
		var me = this;

		const treepanel = field.up('treepanel');
		const store = treepanel.getStore();

		if(event.getKey() != event.ENTER){ //Enter일 경우에만 동작
			return;
		}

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
		
		var searchString = me.getView().down('#searchField').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
	},
	
	strMarkRedPlus: function(search, subject) {
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
    }
});
