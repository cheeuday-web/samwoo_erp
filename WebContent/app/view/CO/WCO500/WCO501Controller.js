Ext.define('iPlusERP.view.CO.WCO500.WCO501Controller', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.WCO501',
	
	rRecord: false,

	init: function () {
        this.control(
			{
				'WCO501': {
					
				}
			}
		);	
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

	onKeyUp_Search: function (field, event) {
		var me = this;

		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},

	onAdd: function (btn) {
		var me = this;
		
		const grid = me.getView().down('#grid_PuUser');	
		const store = me.getViewModel().getStore('gridStore_PuUser');	

		let record = {
			PURC_GRP_TYP_NM: '구매',
			PURC_GRP_CD: '',
			USR_ID: '',
			COMP_NM: '엘엔에프'
		}
		
		store.add(record);

		grid.getView().focusRow(store.getCount() - 1);
		grid.getSelectionModel().select(store.getCount() - 1);
	},

	onView: function(btn) {
		var me = this;

		const grid = me.getView().down('#grid_PuUser');	
		const store = me.getViewModel().getStore('gridStore_PuUser');		
		store.load({
			params: {
				SYS_ID: gSysId,
				COMP_CD: gCompCd,
				LANG_CD: window.localStorage.getItem('lang')
			},
			callback: function(records, operation, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},

	onReg: function (btn) {
		var me = this;

		const grid = me.getView().down('#grid_PuUser');
		const store = me.getViewModel().getStore('gridStore_PuUser');	

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경된 내역이 없습니다.'));
			return ;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (!record.data.PURC_GRP_CD) {
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('구매그룹을 선택하세요.'));
				grid.getView().focusRow(i);
				grid.getSelectionModel().select(i);
				return;
			}

			if (!record.data.USR_ID) {
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('구매그룹 담당자를 선택하세요.'));
				grid.getView().focusRow(i);
				grid.getSelectionModel().select(i);
				return;
			}

			if (record.dirty) {
				if (!record.data.DELETE) {
					var sPurcGrpCd = record.get('PURC_GRP_CD');
					for (var j=0; j<store.getCount(); j++) {
						var record2 = store.getAt(j);
						if (i != j) {
							if (sPurcGrpCd == record2.get('PURC_GRP_CD')) {
								Ext.Msg.alert(replaceLocale('알림'), replaceLocale('선택하신 그룹코드가 이미 존재합니다.'));	
								grid.getView().focusRow(j);
								grid.getSelectionModel().select(j);		 
								return;
							}
						}
					}
				}
				
				record.set('SYS_ID', gSysId);
				record.set('COMP_CD', gCompCd);
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', record.data.DELETE ? 'D' : 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast(replaceLocale('알림'), replaceLocale('저장하였습니다.'));
				store.reload();
			}
		});
	},

	onSelectPurcGrp: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);	
		me.rRecord = grid.getStore().getAt(rowIndex);

		const win = Ext.create('Ext.window.Window', {
			title: replaceLocale('구매그룹코드 검색'),
			width: '40%',
			height: '40%',
			layout: 'fit',
			bodyPadding: 5,
			items: [
				{
					xtype: 'grid',
					itemId: 'grid_Win01',
					viewConfig: {
						enableTextSelection: true
					},
					store: Ext.create('Ext.data.Store', {
						autoLoad: false,
						proxy: {
							type: 'ajax',
							url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_PURC_GROUP',
							reader: {
								type: 'json',
								rootProperty: 'data'
							}
						}
					}),
					listeners: {
						cellclick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
							const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
							if (dataIndex == 'PURC_GRP_CD') {								
								me.rRecord.set('PURC_GRP_CD', record.get('PURC_GRP_CD'));
								me.rRecord.set('PURC_GRP_NM', record.get('PURC_GRP_NM'));									
								win.close();
							}
						},
						render: function (grid) {
							const store = grid.getStore();
							me.onLoadStore_Charger_Window(win, store);
						}
					},
					tbar: [
						{
							xtype: 'textfield',		
							itemId: 'searchField',
							fieldLabel: replaceLocale('통합검색'),
							emptyText: replaceLocale('담당코드, 담당명'),
							inputType: 'search',
							checkChangeBuffer: 300,
							width: '50%',
							inputType: 'search',
							labelSeparator: '',
							enableKeyEvents: true,
							listeners: {
								keyup: function (field, event) {
									if (event.getKey() == event.ENTER) {
										const grid = field.up('grid');
										const store = grid.getStore();
										me.onLoadStore_Charger_Window(win, store);
									}
								}
							}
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
									const grid = win.down('grid');
									const store = grid.getStore();
									me.onLoadStore_Charger_Window(win, store);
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
							text: replaceLocale('구매그룹유형'),
							align: 'center',
							dataIndex: 'PURC_GRP_TYP',
						},
						{
							text: replaceLocale('구매그룹코드'),
							align: 'center',
							dataIndex: 'PURC_GRP_CD',
							renderer: function (value, meta, record) {
								meta.tdCls = 'fontImpotantCls';
								return value;
							}
						},
						{
							text: replaceLocale('구매그룹명'),
							align: 'center',
							dataIndex: 'PURC_GRP_NM'
						},
						{
							flex: 1
						}
					]
				}
			]
		});
		win.show();
	},

	onSelectUser: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);	
		me.rRecord = grid.getStore().getAt(rowIndex);

		const win = Ext.create('Ext.window.Window', {
			title: replaceLocale('구매담당자 검색'),
			width: '40%',
			height: '40%',
			layout: 'fit',
			bodyPadding: 5,
			items: [
				{
					xtype: 'grid',
					itemId: 'grid_Win01',
					viewConfig: {
						enableTextSelection: true
					},
					store: Ext.create('Ext.data.Store', {
						autoLoad: false,
						proxy: {
							type: 'ajax',
							url: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA101_CHARGER_LIST2',
							reader: {
								type: 'json',
								rootProperty: 'data'
							}
						}
					}),
					listeners: {
						cellclick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
							const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
							if (dataIndex == 'USR_ID' || dataIndex == 'USR_NM') {								
								me.rRecord.set('USR_ID', record.get('USR_ID'));
								me.rRecord.set('USR_NM', record.get('USR_NM'));									
								win.close();
							}
						},
						render: function (grid) {
							const store = grid.getStore();
							me.onLoadStore_Charger_Window(win, store);
						}
					},
					tbar: [
						{
							xtype: 'textfield',		
							itemId: 'searchField',
							fieldLabel: replaceLocale('통합검색'),
							emptyText: replaceLocale('사용자ID, 사용자명'),
							inputType: 'search',
							checkChangeBuffer: 300,
							width: '50%',
							inputType: 'search',
							labelSeparator: '',
							enableKeyEvents: true,
							listeners: {
								keyup: function (field, event) {
									if (event.getKey() == event.ENTER) {
										const grid = field.up('grid');
										const store = grid.getStore();
										me.onLoadStore_Charger_Window(win, store);
									}
								}
							}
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
									const grid = win.down('grid');
									const store = grid.getStore();
									me.onLoadStore_Charger_Window(win, store);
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
							text: replaceLocale('부서명'),
							width: 200,
							dataIndex: 'DEPT_NM',
						},
						{
							text: replaceLocale('사용자ID'),
							align: 'center',
							dataIndex: 'USR_ID',
							renderer: function (value, meta, record) {
								meta.tdCls = 'fontImpotantCls';
								return value;
							}
						},
						{
							text: replaceLocale('사용자명'),
							align: 'center',
							dataIndex: 'USR_NM',
							renderer: function (value, meta, record) {
								meta.tdCls = 'fontImpotantCls';
								return value;
							}
						},
						{
							text: replaceLocale('사번'),
							align: 'center'
						},
						{
							flex: 1
						}
					]
				}
			]
		});
		win.show();
	},

	onLoadStore_Charger_Window: function(win, store) {
		var me = this;
		
		store.reload({
			params: {
				SYS_ID: gSysId,
				COMP_CD: gCompCd,
				LANG_CD: window.localStorage.getItem('lang'),
				SEARCH_NAME: win.down('#searchField').getValue(),
				MOL_CLS: 'PU',
				SG_CD: ''
			},
			callback: function (records, op, success) {
				if (success) {
					
				}
			}
		});
	}
});
