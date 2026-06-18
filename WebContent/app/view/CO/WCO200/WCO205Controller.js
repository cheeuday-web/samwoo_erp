Ext.define('iPlusERP.view.CO.WCO200.WCO205Controller', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.WCO205',
	
	rSelect: 0,
	rRecord: false,

	init: function () {
        this.control(
			{
				'WCO205': {
					boxready: 'onBoxReady'
				},
				'WCO205 #grid_PartnerList': {
					select: 'onSelect_PartnerList'
				}
			}
		);	
	},
	
	onBoxReady: function () {
		var me = this;

		me.onView();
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
					} 
					
					// 저장 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK03_FLAG') == '1' && records[0].get('DEFAULT_CHECK03') == '1') {
						me.getView().down('#onReg').setHidden(false); 
					} 
					
					// 삭제 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK04_FLAG') == '1' && records[0].get('DEFAULT_CHECK04') == '1') {
						me.getView().down('#onDelete').setHidden(false);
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

		const grid = me.getView().down('#grid_PartnerList');
		const store = me.getViewModel().getStore('gridStore_PartnerList');
		store.load({
			params: {
				SYS_ID: gSysId,
				LANG_CD: window.localStorage.getItem('lang'),
				COMP_CD: gCompCd,
				VD_CD: me.getView().down('#tf_VdCd').value,
				AREA_USER_ID: me.getView().down('#cbf_MyPartner').value ? gUserId : ''
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.rRecord = false;
						me.onView_PriceList();
						return;
					}

					var findRecord = store.findRecord('VD_CD', me.rRecord ? me.rRecord.data.VD_CD : '');
					me.rSelect = findRecord ? store.indexOf(findRecord) : 0;
					grid.getView().focusRow(me.rSelect);
					grid.getSelectionModel().select(me.rSelect);
				}
			}
		});
	},

	onSelect_PartnerList: function (rowModel, record, index, eOpts) {
		var me = this;

		me.rSelect = index;
        me.rRecord = record;

		me.onView_PriceList();
	},

	onView_PriceList: function () {
		var me = this;

		const store = me.getViewModel().getStore('gridStore_PriceManager');
		store.load({
			params: {
				SYS_ID: gSysId,
				LANG_CD: window.localStorage.getItem('lang'),
				VD_CD: me.rRecord ? me.rRecord.data.VD_CD : ''
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});
	},

	onSearch_Partner: function (field) {
		var me = this;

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
								me.onSet_VD_CD(record);
								win.close();
							}
						},
						render: function (grid) {
							const store = grid.getStore();
							store.load({
								params: {
									MY_PARTNER: win.down('#cbf_MyPartner').value ? gUserId : '',
									VD_CD: field.value
								},
								callback: function (records, op, success) {
									if (success) {
										if (records.length == 1) {
											me.onSet_VD_CD(records[0]);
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
								// change: function (field) {									
								// 	var grid = field.up('grid');
								// 	var store = grid.getStore();

								// 	store.clearFilter();
								// 	if (!!field.value) {
								// 		var filters = [
								// 			new Ext.util.Filter({
								// 				filterFn: function (item) {
								// 					return item.get('VD_CD').toLowerCase().indexOf(field.value.toLowerCase()) > -1
								// 						|| item.get('VD_NM_LOC').toLowerCase().indexOf(field.value.toLowerCase()) > -1;
								// 				}
								// 			})
								// 		];
								// 		store.filter(filters);
								// 	} 
								// },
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
														me.onSet_VD_CD(records[0]);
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
													me.onSet_VD_CD(records[0]);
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
							dataIndex: 'VD_NM_LOC',
							// renderer: function (value, meta, record) {
							// 	var searchString = win.down('#searchField').value;
							// 	if (searchString.length > 0) {
							// 		return value.replace(new RegExp('(' + searchString + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
							// 	}
							// 	return value;
							// }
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

	onSet_VD_CD: function (record) {
		var me = this;

		me.getView().down('#tf_VdCd').setValue(record.data.VD_CD);
		me.getView().down('#df_VdNmCustom').setValue(record.data.VD_NM_LOC_CUSTOM);

		me.onView();
	},

	onKeyUp_VD_CD: function (field, event) {
		var me = this;

		if (event.getKey() == event.ENTER) {
			me.onSearch_Partner(field);
		}
	}
});
