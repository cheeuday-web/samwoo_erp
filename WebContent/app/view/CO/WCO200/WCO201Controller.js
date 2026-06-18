Ext.define('iPlusERP.view.CO.WCO200.WCO201Controller', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.WCO201_BACK',
	
	init: function () {
        this.control(
			{
				'WCO201': {
					boxready: 'onBoxReady'
				},
				'WCO201 button': {
					click: this.onBtnClick
				},
				'WCO201 #grid_01': {
					cellclick: 'onCellClick'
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

					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false); 
					} 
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
													me.onSet_VD_CD(record);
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
						},
						{
							text: replaceLocale('상세주소'),
							flex: 1,
							dataIndex: 'DLVR_DTL_ADDR'
						},
						{
							text: replaceLocale('번지/호수'),
							flex: 1,
							dataIndex: 'STREET_NUMBER'
						}
					]
				}
			]
		});
		win.show();
	},

	onAdd_Terminal: function (btn) {
		var me = this;

		const win = Ext.create('iPlusERP.view.common.window.AddTerminal');
		win.show();
	},
	
	onBtnClick: function(btn) {
		var me = this;
		
		switch(btn.itemId) {
		case 'onView':
			me.onView(btn);
			break;
		}
	},
	
	onView: function(btn) {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();		
		var vd_cd = me.getView().down('#tf_VdCd').getValue();
		var check_value = me.getView().down('#cbf_MyPartner').getValue();
		store.removeAll();
		// store.proxy.setTimeout(60000);
		store.load({
			params: {
				SYS_ID : gSysId,
				LANG_CD: window.localStorage.getItem('lang'),
				COMP_CD : gCompCd,
				VD_CD : vd_cd,
				MY_PARTNER: check_value ? gUserId : '',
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

	onLoad_Form: function (record) {
		var me = this;
		const store = Ext.create('Ext.data.Store', {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_SEARCH_PARTNER2',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});

		store.load({
			params: {
				VD_CD: record.data.VD_CD
			},
			callback: function (records, op, success) {
				if (success) {
					
				}
			}
		});
	},

	onKeyUp_VD_CD: function (field, event) {
		var me = this;

		if (event.getKey() == event.ENTER) {
			me.onSearch_Partner(field);
		}
	},
	
	onRender_NAT: function(value, meta, record) {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_C001');
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME');
			}
		}
	},
	
	onSet_VD_CD: function (record) {
		var me = this;

		me.getView().down('#tf_VdCd').setValue(record.data.VD_CD);
		me.getView().down('#df_VdNmCustom').setValue(record.data.VD_NM_LOC_CUSTOM);

		me.onView();
	},
	
	onCellClick: function(view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;
		
		var dataIndex = view.getGridColumns()[cellIndex].dataIndex;
		if (dataIndex == 'VD_NM_LOC') {
			
			//탭 이동 및 상세기능
			var tabPanel = Ext.getCmp('ContentPanel');
			
			onCreateTap('WCO201_01', replaceLocale('파트너정보 상세'));
			
			tabPanel.getActiveTab().getController().pCtrl = me;
			tabPanel.getActiveTab().getController().rSysId = record.get('SYS_ID');
			tabPanel.getActiveTab().getController().rCompCd = record.get('COMP_CD');	
			
			tabPanel.getActiveTab().down('#cp_Depth').setHtml('<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>' + me.getView().title + '</li><li>' + replaceLocale('파트너정보 상세') + '</li></ul>');
			
			tabPanel.getActiveTab().getController().onLoad_Form(record.get('SYS_ID'), record.get('VD_CD'));
		}
	},
	
});
