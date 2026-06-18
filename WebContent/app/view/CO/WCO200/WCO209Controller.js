Ext.define('iPlusERP.view.CO.WCO200.WCO209Controller', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.WCO209',
	
	rRecord: false,
	
	searchIndex: 0,
	searchIndexArr: [], //계정명 검색에 사용되는 변수. index 배열
	searchStr: '',		//검색한 문자열

	init: function () {
        this.control(
			{
				'WCO209': {
					boxready: 'onBoxReady'
				},
				'WCO209 treepanel': {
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
				{name: 'DELETE_CHECK', type: 'bool'}
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO209_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO209_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO209_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO209_01_IUD'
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

	onAdd: function (btn) {
		var me = this;

		if (!me.rRecord) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('분류를 선택하세요.'));
			return;
		}

		if (me.rRecord.data.CATE_LVL != 4) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('3레벨에서만 생성할 수 있습니다.'));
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
			SORT: me.rRecord.data.SORT,
			// CATE_CD1: me.rRecord.data.SORT.split('/')[0],
			// CATE_CD2: me.rRecord.data.SORT.split('/')[1],
			// CATE_CD3: me.rRecord.data.SORT.split('/')[2],
			// CATE_CD4: me.rRecord.data.SORT.split('/')[3],
			AREA_USR_ID: '',
			leaf: true,
			iconCls: 'x-fas fa-file',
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
		let records2 = [];
		for (var i = 0; i < store.getCount(); i++) { 
			var record = store.getAt(i);

			if (!record.get('CATE_CD')) {
				record.parentNode.expand();
				onCellEditFocus2(i, 'CATE_CD', tree); 
				return;
			}

			if (record.dirty) {
				record.set('CATE_CD1', record.data.SORT.split('/')[0]);
				record.set('CATE_CD2', record.data.SORT.split('/')[1]);
				record.set('CATE_CD3', record.data.SORT.split('/')[2]);
				record.set('CATE_CD4', record.data.SORT.split('/')[3]);
				record.set('AREA_USR_ID', record.data.AREA_USR_ID ? record.data.AREA_USR_ID : '');
				record.set('SYS_ID', gSysId);
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', record.data.DELETE_CHECK ? 'D' : 'IU');
				records2.push(record.data);

				if (!record.data.STS) {
					records.push(record.data);
				} else {
					if (record.previousValues.CATE_CD) {
						if (record.previousValues.CATE_CD != record.data.CATE_CD) {
							records.push(record.data);
						}
					} 
				}
			}
		}

		var isThere = false;
		var overlapCode = [];
		for (var i in records) {
			Ext.Ajax.request({
				url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO209_01_GET_CATE_CD',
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

		if (isThere) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('분류코드 중복체크중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'));
			return;
		}

		if (overlapCode.length > 0) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale(overlapCode.toString() + ' 분류코드가 이미 존재합니다.'));
			return;
		}

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO209_01_IUD',
			method: 'POST',
			params: { 
				data: Ext.util.JSON.encode(records2)
			},
			success: function (response) {
				showToast(replaceLocale('알림'), replaceLocale(btn.text + ' 하였습니다.'));
				me.onView();
			},
			failure : function(){
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('저장하는 중에 문제가 발생했습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'));
				return;
			}
		});
		
		// store.sync({
		// 	success: function () { 
		// 		showToast(replaceLocale('알림'), replaceLocale(btn.text + ' 하였습니다.'));
		// 		me.onView();
		// 	}
		// });
	},

	onSearch_Partner: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);
		
		const win = Ext.create('Ext.window.Window', {
			title: replaceLocale('파트너 검색'),
			width: '50%',
			height: '50%',
			layout: 'fit',
			bodyPadding: 5,
			items: [
				{
					xtype: 'grid',
					viewConfig: {
						enableTextSelection: true
					},
					store: Ext.create('Ext.data.Store', {
						autoLoad: false,
						proxy: {
							type: 'ajax',
							url: Ext.manifest.api_url + '/com/common/jvStoreFunction_SEARCH_PARTNER',
							reader: {
								type: 'json',
								rootProperty: 'data'
							}
						}
					}),
					listeners: {
						cellclick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
							const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
							if (dataIndex == 'VD_CD') {
								me.onSetVd(record);
								win.close();
							}
						},
						render: function (grid) {
							const store = grid.getStore();
							store.load({
								params: {
									MY_PARTNER: win.down('#cbf_MyPartner').value ? gUserId : '',
									VD_CD: ''
								},
								callback: function (records, op, success) {
									if (success) {
										if (records.length == 1) {
											me.onSetVd(records[0]);
											win.close();
											return;
										}
									}
								}
							});
						}
					},
					tbar: [
						{
							xtype: 'textfield',		
							itemId: 'searchField',
							fieldLabel: replaceLocale('통합검색'),
							labelSeparator: '',
							labelWidth: 60,
							emptyText: replaceLocale('코드, 파트너명 검색'),
							inputType: 'search',
							checkChangeBuffer: 300,
							enableKeyEvents: true,
							listeners: {
								keyup: function (field, event) {
									if (event.getKey() == event.ENTER) {
										const grid = field.up('grid');
										const store = grid.getStore();
										store.reload({
											params: {
												MY_PARTNER: win.down('#cbf_MyPartner').value ? gUserId : '',
												VD_CD: field.value
											},
											callback: function (records, op, success) {
												if (success) {
													if (records.length == 1) {
														me.onSetVd(records[0]);
														win.close();
														return;
													}
												}
											}
										});
									}
								}
							}
						},
						{
							xtype: 'checkboxfield',
							itemId: 'cbf_MyPartner',
							boxLabel: 'My Partner',
							inputValue: '1'
						},
						'->',						
						{
							xtype: 'button',
							text: replaceLocale('조회'),
							margin: '0 5 0 0',
							iconCls: 'x-fas fa-search',
							ui: 'default-small',
							listeners: {
								click: function (btn) {
									const grid = btn.up('grid');
									const store = grid.getStore();
									store.reload({
										params: {
											MY_PARTNER: win.down('#cbf_MyPartner').value ? gUserId : '',
											VD_CD: win.down('#searchField').value
										},
										callback: function (records, op, success) {
											if (success) {
												if (records.length == 1) {
													me.onSetVd(records[0]);
													win.close();
													return;
												}
											}
										}
									});
								}
							}
						},
						{
							xtype: 'button',
							text: replaceLocale('닫기'),
							iconCls: 'x-fas fa-times',
							ui: 'default-small',
							listeners: {
								click: function () {
									win.close();
								}
							}
						}
					],
					columns: [
						{
							xtype: 'rownumberer'
						},
						{
							text: replaceLocale('코드'),
							dataIndex: 'VD_CD',
							align: 'center',
							renderer: function (value, meta, record) {
								meta.tdCls = 'fontImpotantCls';
								return value;
							}
						},
						{
							text: replaceLocale('파트너명'),
							width: 200,
							dataIndex: 'VD_NM_LOC'
						},
						{
							text: replaceLocale('상세주소'),
							flex: 1,
							dataIndex: 'DTL_ADDR_1_LOC'
						},
						{
							text: replaceLocale('번지/호수'),
							flex: 1,
							dataIndex: 'DTL_ADDR_2_LOC'
						}
					]
				}
			]
		});
		win.show();
	},

	onSetVd: function (record) {
		var me = this;

		me.rRecord.set('VD_SN', record.data.VD_SN);
		me.rRecord.set('CATE_CD', record.data.VD_CD);
		me.rRecord.set('CATE_NM', record.data.VD_NM_LOC);
		me.rRecord.set('text', record.data.VD_NM_LOC);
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
					child3.collapse();
					child3.findChildBy(function (child4) {
						child4.collapse();
						child4.findChildBy(function (child5) {
							if (new RegExp(field.value, 'gi').test(child5.data.text)) {
								child5.parentNode.expand();
							}
						});
					});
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
    },
    
    onRenderer_AREA_USR_ID: function (value, metaData, record, rowIndex, colIndex, store, view) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_V001');		
		if (value) {
			var record = store.findRecord('CODE_ID', value);
			if (record) {				
				return record.get('CODE_NAME');
			}
		}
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
	}
});
