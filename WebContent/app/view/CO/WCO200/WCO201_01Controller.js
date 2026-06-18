Ext.define('iPlusERP.view.CO.WCO200.WCO201_01Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WCO201_01',

	rRecord: false,
	rSysId: false,
	rCompCd: false,
	rVdCd: false,
	rVdSn: false,

    init: function () {
		this.control(
			{
				
				'WCO201_01 button': {
					click: 'onBtnClick'
				},
				'WCO201_01 checkboxfield': {
					change: this.onChange
				},
				'WCO201_01 combo': {
					select: this.onChange
				},
				'WAS401 #grid_File': {
					cellclick: 'onCellClick_File'
				},
			}
		);
	},

    onKeyUp_PriceCD: function (field, event) {
    	var me = this;
    	
		if (event.getKey() == event.ENTER) {
			me.onOpenWindow(field);
		}
	},
	
	onOpenWindow: function(field) {
		var me = this;
		
		var win;		
		switch (field.itemId) {
		
			case 'tf_CATE_NM': {		// 파트너 지역분류
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.PartnerLocation');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'tf_Price' : 
			case 'tf_RmaPrice': {

				let priceTitle = field.itemId == 'tf_RmaPrice' ? 'RMA단가 마스터' : '판매단가 마스터';
				let priceGbn = field.itemId == 'tf_RmaPrice' ? '01' : '02';
				let priceHidden = field.itemId == 'tf_RmaPrice' ? false : true;

				const win = Ext.create('Ext.window.Window', {
					title: replaceLocale(priceTitle),
					width: '50%',
					height: '50%',
					layout: 'fit',
					bodyPadding: 5,
					items: [
						{
							xtype: 'grid',
							selModel: 'cellmodel',
							columnLines: true,
							viewConfig: {
								emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
								enableTextSelection: true,
								overItemCls: 'row-over-color-none'
							},
							plugins: [
								{
									ptype: 'cellediting',
									clicksToEdit: 1
								},
								{
									ptype: 'gridexporter'
								}
							],
							store: Ext.create('Ext.data.Store', {
								autoLoad: false,
								fields: [
									{name: 'LOC_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
									{name: 'DELETE', type: 'bool'}
								],
								proxy: {
									type: 'ajax',
									api: {
										create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_01_SET_PRICE',
										read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_01_GET_PRICE',
										update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_01_SET_PRICE',
										destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_01_SET_PRICE',
									},
									reader: {
										type: 'json',
										rootProperty: 'data'
									},
									writer: {
										type: 'json',
										writeAllFields: true,
										encode : true,
										rootProperty: 'data'
									}
								}
							}),
							listeners: {
								render: function(grid) {
									var store = grid.getStore();

									store.load({
										params: {
											SYS_ID: gSysId,
											VD_CD: me.rRecord ? me.rRecord.get('VD_CD') : '',
											PRICE_GBN: priceGbn // RMA 단가
										},
										callback: function(records, op, success) {
											if (success) {

											}
										}
									});
								}
							},
							tbar: [
								'->',				
								{
									xtype: 'button',
									text: replaceLocale('신규'),
									margin: '0 5 0 0',
									iconCls: 'x-fas fa-plus',
									ui: 'default-small',
									listeners: {
										click: function (btn) {
											var grid = btn.up('grid');
											// var store = grid.getStore();

											// var record = {
											// 	SEQ: '',
											// 	RMA_PRICE_CD: '',
											// 	RMA_PRICE_NM: '',
											// 	RMA_DISC_CLS: '',
											// 	PRICE_CD: '',
											// 	PRICE_NM: '',
											// 	PART_DISC_CLS: '',
											// 	ACCY_DISC_CLS: ''
											// }
											// store.add(record);

											var winPrice = Ext.create('iPlusERP.view.common.window.SearchPrice');
											winPrice.getController().pCtrl = me;
											winPrice.getController().pLocation = grid;
											winPrice.getController().pLocationSub = field.itemId == 'tf_RmaPrice' ? '01' : '02';
											winPrice.getController().pParam1 = '';
											winPrice.getController().pParam2 = '';
											winPrice.show();
											winPrice.getController().onView();
										}
									}
								},		
								{
									xtype: 'button',
									text: replaceLocale('저장'),
									margin: '0 5 0 0',
									iconCls: 'x-fas fa-save',
									ui: 'default-small',
									listeners: {
										click: function (btn) {
											var grid = btn.up('grid');
											var store = grid.getStore();

											var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
											var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
											if (modifiedRecords.length == 0 && removedRecords.length == 0) {  
												Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경한 내역이 없습니다.'));
												return ;
											}

											for (var i = 0; i < store.getCount(); i++) {
												var record = store.getAt(i);
									
												if (priceGbn == '01') {
													if (!record.get('RMA_PRICE_CD')) {
														onCellEditFocus2(i, 'RMA_PRICE_CD', grid); 
														return;
													}
													
													if (!record.get('RMA_DISC_CLS')) {
														onCellEditFocus2(i, 'RMA_DISC_CLS', grid); 
														return;
													}
												} else {
													if (!record.get('PRICE_CD')) {
														onCellEditFocus2(i, 'PRICE_CD', grid); 
														return;
													}
													
													if (!record.get('PART_DISC_CLS')) {
														onCellEditFocus2(i, 'PART_DISC_CLS', grid); 
														return;
													}

													if (!record.get('ACCY_DISC_CLS')) {
														onCellEditFocus2(i, 'ACCY_DISC_CLS', grid); 
														return;
													}
												}
												
												if (record.dirty) {
													record.set('SYS_ID', gSysId);
													record.set('VD_CD', me.rRecord.get('VD_CD'));
													record.set('OPMAN_CODE', gUserId);
													record.set('IUD', record.data.DELETE ? 'D' : 'IU');
												}
											}

											store.sync({
												success: function() {
													showToast('알림', '저장 하였습니다.');
													store.reload();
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
									text: replaceLocale('RMA단가코드'),
									dataIndex: 'RMA_PRICE_CD',
									hidden: priceHidden,
									flex: 1
								},
								{
									text: replaceLocale('RMA단가명'),
									flex: 1,
									hidden: priceHidden,
									dataIndex: 'RMA_PRICE_NM',
								},	
								{
									text: '<font color="#FF006C">*</font> ' + replaceLocale('RMA할인등급'),
									cls: 'editColumnCls',
									dataIndex: 'RMA_DISC_CLS',
									flex: 1,
									hidden: priceHidden,
									editor: {										
										xtype: 'combo',
										queryMode: 'local',
										displayField: 'CODE_NAME',
										valueField: 'CODE_ID',
										store: me.getViewModel().getStore('cboStore_V079'),
										allowBlank: false
									},
									renderer: function(value, meta, record) {
										var store = me.getViewModel().getStore('cboStore_V079');		
										if (value) {
											var findRecord = store.findRecord('CODE_ID', value);
											if (findRecord) {
												return findRecord.get('CODE_NAME');
											} 
										} 
									}
								},	
								{
									text: replaceLocale('판매단가코드'),
									dataIndex: 'PRICE_CD',
									hidden: !priceHidden,
									flex: 1,
									editor: {
										xtype: 'textfield',
										selectOnFocus: true
									}
								},
								{
									text: replaceLocale('판매단가명'),
									flex: 1,
									hidden: !priceHidden,
									dataIndex: 'PRICE_NM',
								},	
								{
									text: '<font color="#FF006C">*</font> ' + replaceLocale('부품할인등급'),
									cls: 'editColumnCls',
									dataIndex: 'PART_DISC_CLS',
									flex: 1,
									hidden: !priceHidden,
									editor: {										
										xtype: 'combo',
										queryMode: 'local',
										displayField: 'CODE_NAME',
										valueField: 'CODE_ID',
										store: me.getViewModel().getStore('cboStore_V003'),
										allowBlank: false
									},
									renderer: function(value, meta, record) {
										var store = me.getViewModel().getStore('cboStore_V003');		
										if (value) {
											var findRecord = store.findRecord('CODE_ID', value);
											if (findRecord) {
												return findRecord.get('CODE_NAME');
											} 
										} 
									}
								},	
								{
									text: '<font color="#FF006C">*</font> ' + replaceLocale('악세사리할인등급'),
									cls: 'editColumnCls',
									dataIndex: 'ACCY_DISC_CLS',
									flex: 1,
									hidden: !priceHidden,
									editor: {										
										xtype: 'combo',
										queryMode: 'local',
										displayField: 'CODE_NAME',
										valueField: 'CODE_ID',
										store: me.getViewModel().getStore('cboStore_V004'),
										allowBlank: false
									},
									renderer: function(value, meta, record) {
										var store = me.getViewModel().getStore('cboStore_V004');		
										if (value) {
											var findRecord = store.findRecord('CODE_ID', value);
											if (findRecord) {
												return findRecord.get('CODE_NAME');
											} 
										} 
									}
								},											
								{
									xtype: 'checkcolumn',
									text: replaceLocale('삭제'),
									dataIndex: 'DELETE',
									renderer: function (value, meta, record) {
										if (record.get('SYSTEM_FLAG') == '1') {
											meta.tdCls = 'x-item-disabled';
										}
										return new Ext.grid.column.Check().renderer(value);
									},
									listeners: {
										checkchange: function (checkcolumn, rowIndex, checked, eOpts) {
											var grid = checkcolumn.up('grid');
											var store = grid.getStore();
											var record = store.getAt(rowIndex);
									
											if (record.crudState == "C") {     
												record.set('SYS_ID', gSysId);
												record.set('OPMAN_CODE', gUserId);
												record.set('IUD', 'D');
												store.remove(record);
											}
										},
									}
								}
							]
						}
					]
				});
				win.show();
				win.on('close', function() {
					me.onLoad_Form(gSysId, me.rRecord.get('VD_CD'));
				});

				// if (!win) {
				// 	win = Ext.create('iPlusERP.view.common.window.SearchPrice');
				// 	win.getController().pCtrl = me;
				// 	win.getController().pLocation = field;
				// 	win.getController().pParam1 = '';
				// 	win.getController().pParam2 = '';
				// 	win.getController().onView();
				// }
				// win.show();
				break;
			}
		}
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
    
    onSet_Price: function(location, pRecord, locationSub) {
    	var me = this;
    	
    	if (location.itemId == 'tf_RmaPrice') {
			var form = location.up('form').getForm();
			
			form.findField('RMA_PRICE_CD').setValue(pRecord.get('PRICE_CD').trim()); 
			form.findField('RMA_PRICE_NM').setValue(pRecord.get('PRICE_NM').trim());
		} else if (location.itemId == 'tf_Price') {
			var form = location.up('form').getForm();
			
			form.findField('PRICE_CD').setValue(pRecord.get('PRICE_CD').trim()); 
			form.findField('PRICE_NM').setValue(pRecord.get('PRICE_NM').trim());
		} else {
			var grid = location;
			var store = grid.getStore();

			var record = {
				SEQ: '',
				PRICE_GBN: locationSub,
				RMA_PRICE_CD: locationSub == '01' ? pRecord.get('PRICE_CD').trim() : '',
				RMA_PRICE_NM: locationSub == '01' ? pRecord.get('PRICE_NM').trim() : '',
				RMA_DISC_CLS: locationSub == '01' ? '' : '',
				PRICE_CD: locationSub == '01' ? '' : pRecord.get('PRICE_CD').trim(),
				PRICE_NM: locationSub == '01' ? '' : pRecord.get('PRICE_NM').trim(),
				PART_DISC_CLS: locationSub == '01' ? '' : '',
				ACCY_DISC_CLS: locationSub == '01' ? '' : ''
			}
			store.add(record);
		}
    },
    
    onSet_Location: function(location, record, cate_cd1,cate_cd2,cate_cd3,cate_cd4) {
    	var me = this;
    	
    	if (location.itemId == 'tf_CATE_NM') {
			var form = location.up('form').getForm();
			
			form.findField('CATE_CD1').setValue(cate_cd1);
			form.findField('CATE_CD2').setValue(cate_cd2); 
			form.findField('CATE_CD3').setValue(cate_cd3); 
			form.findField('CATE_CD4').setValue(cate_cd4); 
			form.findField('CATE_NM').setValue(record.get('depth_fullname').trim()); 
    	}
    },
    
    onClose: function () {
        var me = this;

        me.getView().close();
    },
    
    onSave: function (btn) {
		var me = this;

		const form = me.getView().down('#form_01').getForm();
		
		if (form.isValid()) {
			form.submit({				
				url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_02_IUD',
				params: {
					SYS_ID: gSysId,
					VD_SN: form.findField('VD_SN').value,
					DLVR_VD_NM: form.findField('DLVR_VD_NM').value,
					DLVR_RECV_NM: form.findField('DLVR_RECV_NM').value,
					DLVR_DTL_ADDR_1_LOC: form.findField('DLVR_DTL_ADDR_1_LOC').value,
					DLVR_DTL_ADDR_2_LOC: form.findField('DLVR_DTL_ADDR_2_LOC').value,
					DLVR_POST_NO: form.findField('DLVR_POST_NO').value,
					DLVR_CITY_LOC: form.findField('DLVR_CITY_LOC').value,
					DLVR_LOC_CD: form.findField('DLVR_LOC_CD').value,
					DLVR_NAT_CD: form.findField('DLVR_NAT_CD').value,
					DLVR_PHONE_NO: form.findField('DLVR_PHONE_NO').value,
					DLVR_HP_NO: form.findField('DLVR_HP_NO').value,
					DLVR_EMAIL: form.findField('DLVR_EMAIL').value,
					AREA_USR_ID: form.findField('AREA_USR_ID').value,
					BLAK_LIST_YN: form.findField('BLAK_LIST_YN').value,
					BLAK_LIST_DT: form.findField('BLAK_LIST_DT').value,	
					BLAK_LIST_REM: form.findField('BLAK_LIST_REM').value,
					DISC_CLS_SD: form.findField('DISC_CLS_SD').value,					
					DISC_CLS_ED: form.findField('DISC_CLS_ED').value,
					PART_DISC_CLS: form.findField('PART_DISC_CLS').value,
					ACCY_DISC_CLS: form.findField('ACCY_DISC_CLS').value,					
					RMA_DISC_CLS: form.findField('RMA_DISC_CLS').value,
					RECV_CD: form.findField('RECV_CD').value,
					TRANS_PAY_CD: form.findField('TRANS_PAY_CD').value,
					PAY_CD: form.findField('PAY_CD').value,
					CENTER_YN: form.findField('CENTER_YN').value,
					TRNS_TYPE_CD: form.findField('TRNS_TYPE_CD').value,
					TRNS_TYPE_CD2: form.findField('TRNS_TYPE_CD2').value,
					TRNS_TYPE_REM: form.findField('TRNS_TYPE_REM').value,
					ATT_NO: form.findField('ATT_NO').value,
					VD_STS: form.findField('VD_STS').value,					
					REM: form.findField('REM').value,
					CATE_CD1: form.findField('CATE_CD1').value,
					CATE_CD2: form.findField('CATE_CD2').value,
					CATE_CD3: form.findField('CATE_CD3').value,
					CATE_CD4: form.findField('CATE_CD4').value,					
					DLVR_DTL_ADDR_3_LOC: form.findField('DLVR_DTL_ADDR_3_LOC').value,
					DLVR_DTL_ADDR_4_LOC: form.findField('DLVR_DTL_ADDR_4_LOC').value,
					DLVR_DTL_ADDR_5_LOC: form.findField('DLVR_DTL_ADDR_5_LOC').value,
					DLVR_VD_NM3: form.findField('DLVR_VD_NM3').value,
					DLVR_VD_NM4: form.findField('DLVR_VD_NM4').value,
					RMA_PRICE_CD: form.findField('RMA_PRICE_CD').value,
					PRICE_CD: form.findField('PRICE_CD').value,
					OPMAN_CODE: gUserId,
					IUD: 'IU'
				},
				waitMsg: replaceLocale('저장중..'),
				success : function(response) {
					showToast(replaceLocale('알림'), replaceLocale('저장하였습니다'));
					me.onSave_ParnerUser();
					me.onLoad_Form(gSysId, form.findField('VD_CD').value);
				},
				failure : function(){
					Ext.Msg.alert(replaceLocale('알림'), replaceLocale('접수방법 등록에 실패 하였습니다.') + '<br><br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
					return;
				}
			
			})
		} 
	},
    
    onChange: function(field) {
		const me = this;
		
		switch (field.itemId) {			
			// 작업의뢰일자
			case 'chk_BlackValue': {
				if (field.getValue()) {
					me.getView().down('#tf_BlackDT').setReadOnly(false);
					me.getView().down('#tf_BlackVREM').setReadOnly(false);
				} else {
					me.getView().down('#tf_BlackDT').setReadOnly(true);
					me.getView().down('#tf_BlackVREM').setReadOnly(true);
				}
				break;
			}
			case 'cbo_DLVR_NAT_CD': {				
				me.onSet_Loc_Cd();
				break
			}
		}
	},	
    
    onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'onBtnNew': {
				me.onBtnNew(btn);
				break;
			}
		}
	},
	

	onBtnNew: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_Partner');
		var store = grid.getStore();
		var record = {
				USR_NM: '',
				EMAIL: '',
				PHONE_NO: '',
				USR_SN: 0,
				HP_NO: '',
				USE_YN: '',
				MAIN_USE_YN: '',
				REM: '',				
				OPMAN_CODE: gUserId,
				IUD: 'IU'
		};
		
		store.add(record);
	},
	
	
	onLoad_Form: function (SYS_ID, VD_CD) {
		var me = this;
		const form = me.getView().down('form').getForm();	
		const store = Ext.create('Ext.data.Store', {
			fields : [
				{name : 'DISC_CLS_SD', type : 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name : 'DISC_CLS_ED', type : 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name : 'BLAK_LIST_DT', type : 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name : 'BLAK_LIST_YN', type : 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});

		store.load({
			params: {
				SYS_ID : gSysId,
				COMP_CD: gCompCd,
				LANG_CD: window.localStorage.getItem('lang'),
				VD_CD : VD_CD,
				MY_PARTNER: '',
			},
			callback: function (records, op, success) {
				if (success) {
					form.loadRecord(records[0]);

					form.findField('RMA_PRICE_CHECK').setValue(records[0].get('RMA_PRICE_CHECK') == '1' ? replaceLocale('설정됨') : replaceLocale('미설정'));
					form.findField('RMA_PRICE_CHECK').setFieldStyle(records[0].get('RMA_PRICE_CHECK') == '1' ? 'color:blue;font-weight:bold;' : 'color:red;font-weight:bold;');
					form.findField('PRICE_CHECK').setValue(records[0].get('PRICE_CHECK') == '1' ? replaceLocale('설정됨') : replaceLocale('미설정'));
					form.findField('PRICE_CHECK').setFieldStyle(records[0].get('PRICE_CHECK') == '1' ? 'color:blue;font-weight:bold;' : 'color:red;font-weight:bold;');

					me.rRecord = records[0];	

					me.onSet_Prices();
					me.onSet_Loc_Cd();
					me.onView_File();
					me.onView_UserList();
				}
			}
		});
	},

	// 설정된 단가 세팅
	onSet_Prices: function() {
		var me = this;

		const store = me.getViewModel().getStore('store_Price');
		store.load({
			params: {
				SYS_ID: gSysId,
				VD_CD: me.rRecord ? me.rRecord.get('VD_CD') : '',
				PRICE_GBN: '' // RMA 단가
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					const items1 = me.getView().down('#fcItems1');
					const items2 = me.getView().down('#fcItems2');

					items1.items.each(function(item) {
						if (item.removeItem) {
							items1.remove(item);
						}
					});

					items2.items.each(function(item) {
						if (item.removeItem) {
							items2.remove(item);
						}
					});

					let records1 = [];
					let records2 = [];
					store.each(function(record) {
						if (record.get('PRICE_GBN') == '01') { // RMA
							var record = {
								xtype: 'textfield',
								fieldLabel: replaceLocale('RMA단가'),
								labelWidth: 120,
								width: '95%',
								removeItem: true,
								readOnly: true,
								readOnlyCls: 'fieldReadOnlyCls',
								value: record.get('RMA_PRICE_CD') + ' - ' + record.get('RMA_PRICE_NM').trim() + ' - ' + record.get('RMA_DISC_NM').trim()
							}
							records1.push(record);
						} else {
							var record = {
								xtype: 'textfield',
								fieldLabel: replaceLocale('판매단가'),
								labelWidth: 130,
								width: '95%',
								margin : '5 0 0 0',
								removeItem: true,
								readOnly: true,
								readOnlyCls: 'fieldReadOnlyCls',
								value: record.get('PRICE_CD') + ' - ' + record.get('PRICE_NM').trim() + ' - ' + record.get('PART_DISC_NM').trim() + ' - ' + record.get('ACCY_DISC_NM').trim()
							}
							records2.push(record);
						}
					});

					items1.insert(15, records1);
					items2.insert(7, records2);
				}
			}
		});
	},
	
	onView_File: function () {
		var me = this;

		const store = me.getViewModel().getStore('gridStore_01');
		store.load({
			params: {
				SYS_ID: gSysId,
				VD_SN: me.rRecord.data.VD_SN,
			},
			callback: function (records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	onView_UserList: function () {
		var me = this;

		const form = me.getView().down('form').getForm();
		const grid = me.getView().down('#grid_Partner');
		const store = me.getViewModel().getStore('gridStore_03');

		store.load({
			params: {
				SYS_ID: gSysId,
				VD_SN: form.findField('VD_SN').value,
			},
			callback: function (records, op, success) {
				if (success) {					
					
				}
			}
		})
    },
	
	
	onSave_ParnerUser: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_Partner');
		var store = grid.getStore();
		var form = me.getView().down('#form_01').getForm();
		var sm = grid.getSelectionModel().getSelection()[0];
		var usr_sn = '';
		
		
		for (var i=0; i<store.getCount(); i++) {			
			var rec = store.getAt(i);
			if (rec.dirty) {
				rec.set('SYS_ID', gSysId);
				rec.set('VD_SN', form.findField('VD_SN').value);
				rec.set('VD_CD', form.findField('VD_CD').value);
				rec.set('USR_SN', rec.get('USR_SN'));
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');			
			}
		}
		store.sync({
			success: function() {
				
			},
			callback: function() {
				
			}
		});
	},
	
	onSet_Loc_Cd : function() {
		var me = this;
		
		var store_loc = me.getViewModel().getStore('cboStore_KR');
		var loc_cd = '';
		
		if(me.getView().down('#cbo_DLVR_NAT_CD').getValue() == 'KR') {
			loc_cd = 'KR';
		} else {
			loc_cd = ''
		}
		
		store_loc.load({
			params: {
				  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 :loc_cd
			},
			callback: function(records, op, success) {							
				
			}
			
		});
	},
	
	uploadAfterrender: function(fileObj) {
		fileObj.fileInputEl.set({multiple: 'multiple'})
	},
	
	uploadChange: function(field, e, value) {
		var me = this;

		const form = me.getView().down('#formFile').getForm();		
		let params = '?SYS_ID=' + gSysId + '&VD_SN=' + me.rRecord.get('VD_SN') + '&OPMAN_CODE=' + gUserId + '&IUD=I';
		form.submit({
			url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_04_IUD' + params,
			waitMsg: replaceLocale('파일 업로드중..'),
			success: function(fp, response) {
				field.fileInputEl.set({ multiple: 'multiple' });
				me.onView_File();
				
				var obj = response.response.responseText ? Ext.JSON.decode(response.response.responseText) : response.result;
				if (!obj.success || obj.success == 'false') {
					Ext.MessageBox.show({
						title: replaceLocale('에러'),
						msg: obj.message,
						icon: Ext.MessageBox.ERROR,
						buttons: Ext.Msg.OK
					});	
					return;
				}
				
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('파일을 업로드 하였습니다.'));
			},
			failure: function(response, request) {
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('파일 업로드중에 문제가 발생했습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
				field.fileInputEl.set({multiple: 'multiple'});
				me.onView_File();	
			}
		})
	},
	
	onCellClick_File: function(view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		var dataIndex = view.getGridColumns()[cellIndex].dataIndex;
		if (dataIndex == 'DOCU_NAME') {			
			var url = Ext.manifest.api_url + '/com/etc/jvFileDownload2?FileCode=' + record.data.DOCU_CODE + '&FileName=' + encodeURIComponent(record.data.DOCU_NAME)+ '&FileExt=' + record.data.FILE_EXT;					
			
			window.open(url, '_self');
		}
	},
	
	onRowRemove: function(grid, rowIndex) {	
		var me = this;
		
		grid.getSelectionModel().select(rowIndex);
		var record = grid.getSelectionModel().getSelection()[0];		
		var store = grid.getStore();
		
		record.set('SYS_ID', gSysId);
		record.set('VD_SN', me.rRecord.get('VD_SN'));
		record.set('DOCU_CODE', record.get('DOCU_CODE'));
		record.set('DOCU_NAME', '');
		record.set('FILE_SIZE', '');
		record.set('FILE_EXT', '');
		record.set('OPMAN_CODE', gUserId);
		record.set('IUD', 'D');
		
		store.remove(record);
		store.sync({
			success: function() {
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('선택한 내역이 삭제 되었습니다.'));
				store.reload();
			},
			callback: function() {
				
			}
		});		
	},
	
	onRemove_User: function(grid, rowIndex, colIndex) {
		var me = this;
		
		grid.getSelectionModel().select(rowIndex);
		
		var sm = grid.getSelectionModel().getSelection()[0];
        
		var store = grid.getStore();
		
		Ext.MessageBox.show({
			title: replaceLocale('알림'),
			msg: replaceLocale('선택한 파트너를 삭제하시겠습니까?'),
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.INFO,
			buttonText:{ 
				yes: replaceLocale('예'), 
				no: replaceLocale('아니요') 
			},
			fn: function(btn){
				if (btn == 'yes') {
					const store = grid.getStore();
					const record = store.getAt(rowIndex);	
					if (record) {
						sm.set('SYS_ID', gSysId);
						sm.set('VD_SN', sm.get('VD_SN'));
						sm.set('USR_SN', sm.get('USR_SN'));
						sm.set('OPMAN_CODE', gUserId);
						sm.set('IUD', 'D');
						store.remove(sm);
						store.sync({
							success: function () {
								Ext.Msg.alert(replaceLocale('알림'), replaceLocale('삭제 하였습니다.'));
								store.reload();
							}
						});
					}
				} 
			}
		});
	},
});