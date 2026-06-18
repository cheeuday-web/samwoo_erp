Ext.define('iPlusERP.view.CO.WCO400.WCO403Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WCO403',
	
	rRecord: false,

	init: function () {
		this.control(
			{
				'WCO403': {
					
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
						me.getView().down('#onNew').setHidden(false);
					}
					
					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false);
						me.onView(); //여기서 버튼불러올때 같이 onView 함수를 시작시켜서 바로 조회가 된다.		
					} 
					
					// 저장 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK03_FLAG') == '1' && records[0].get('DEFAULT_CHECK03') == '1') {
//						me.getView().down('#onExe').setHidden(false);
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
						me.getView().down('#onExcel').setHidden(false);
					} 
				}
			}
		});	
	},
	
	onNew: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_Language');
		const store = me.getViewModel().getStore('gridStore_Language');
		
		var rec = {
			SEQ: '',
			DELETE: false,
			KO: '',
			EN: '',
			CN: '',
			VN: '',
			TH: ''
		}
		
		store.add(rec);
		
		grid.getView().focusRow(store.getCount() - 1);
		grid.getSelectionModel().select(store.getCount() - 1);
		onCellEditFocus2(store.getCount()-1, 'KO', grid);
	},
	
	onView: function () {
		var me = this;
		var grid = me.getView().down('#grid_Language');
		const store = me.getViewModel().getStore('gridStore_Language');
		
		store.load({
			params: {
				SYS_ID: gSysId,
				LANG_CD: window.localStorage.getItem('lang'),
				SEARCH_FIELD: me.getView().down('#searchField').getValue()
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
					
				}
			}
		});
	},

	onKeyUp_Search: function (field, event) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},
	
	onReg: function (btn) {
		var me = this;

		const grid = me.getView().down('#grid_Language');
		const store = me.getViewModel().getStore('gridStore_Language');	

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경된 내역이 없습니다.'));
			return ;
		}
		
		
		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);
			if (!record.get('KO')) { //한국어 입력이 없다면 알림
	            Ext.Msg.alert(replaceLocale('알림'), replaceLocale('한국어 입력은 필수입니다.'));
	            return;
	         }
			if (record.dirty) { //수정되어진 레코드
				if(!record.data.DELETE && record.crudState == "C"){ //만약 삭제 체크박스가 체크되있지않다면 한국어 중복 체크 하고 체크박스에 체크가 되어있다면 삭제가능(이미 중복인 데이터가 들어가있을 시 삭제가능) 나중에 엑셀에서 중복삭제하여 다시 올리면 편할것같음
					var KO = record.get('KO');
					for (var j=0; j<store.getCount(); j++) {
						var record2 = store.getAt(j);
						if (i != j) {
							if (KO == record2.get('KO')) {
								Ext.Msg.alert(replaceLocale('알림'), replaceLocale('한국어에서 중복되는 데이터가 있습니다.'));	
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
	onExcel: function() {
		var me = this;

		const win = Ext.create('Ext.window.Window', {
			title: replaceLocale('다국어 정보 Excel Upload'),
			width: '60%',
			height: '60%',
			layout: 'fit',
			bodyPadding: 5,
			items: [
				{
					xtype:'form',
					itemId: 'formFile',
					layout: 'fit',
					items: [
						{
							xtype: 'grid',
							flex: 1,				
							store: Ext.create('Ext.data.Store', {
								data: [
									
								]
							}),
							tbar: [
								'->',
								 {
									xtype: 'filefield',
									iteId: 'btn_01',
									name: 'uploadFile',					
									buttonText: replaceLocale('엑셀업로드'),
									buttonConfig: {
										iconCls: 'fas fa-file-excel',
										ui: 'default-small',
								    },
									margin: '0 30',
									width: 70,
									buttonOnly: true,
									hideLabel: true,
									listeners: { 
										change: function (btn) {
											var upload = btn.fileInputEl.dom;
											var files = upload.files;

											if (files) {
												// if (getFileType(files[0].name) != 'xls') {
												// 	Ext.Msg.alert('알림', '확장자가 [.xls]인 파일만 가능합니다.');
												// 	btn.fileInputEl.dom.value = '';
												// 	return;
												// }
											}

											var grid = btn.up('grid');
											var store = grid.getStore();

											const form = btn.up('form').getForm(); 
											form.submit({
												url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO403_01_EXCEL_LIST', 
												waitMsg: replaceLocale('엑셀 업로드중..'),
												success: function (fp, res) {
													var obj = JSON.parse(res.response.responseText);
													store.removeAll();
													store.add(obj.data);
												},
												failure: function(form, action) {
													Ext.Msg.alert(replaceLocale('알림'), replaceLocale('엑셀 업로드중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'));
												}
											});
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

											me.getView().getEl().mask('데이터 저장중..');

											var grid = btn.up('grid');
											var store = grid.getStore();

											var tSize = 1;
											var pageSize = 100;
											var emptySize = 0;
											if (store.getCount() > pageSize) {
												emptySize = store.getCount() % pageSize;
												tSize = store.getCount() / pageSize;
												tSize = (emptySize > 0) ? tSize + 1 : tSize;
											}

											var isThere = false;
											for (var i = 0; i < parseInt(tSize); i++) {
												var iRow = 0;
												var dSize = 0;
												if (i == 0) {
													dSize = pageSize + iRow;
												} else {
													dSize = pageSize;
													iRow = (dSize * i);
													dSize = iRow + dSize;
												}
												var records = [];
												
												for (var j = iRow; j < dSize; j++) {
													if (j < store.getCount()) {
														var record = store.getAt(j);
														
														record.set('SYS_ID', gSysId);
														record.set('SEQ', record.get('SEQ') ? record.get('SEQ') : '');
														record.set('KO', record.get('KO') ? record.get('KO') : '');
														record.set('EN', record.get('EN') ? record.get('EN') : '');
														record.set('CN', record.get('CN') ? record.get('CN') : '');
														record.set('VN', record.get('VN') ? record.get('VN') : '');
														record.set('TH', record.get('TH') ? record.get('TH') : '');
														
														record.set('OPMAN_CODE', gUserId);
														record.set('IUD', 'IU');
														
														records.push(record.data);
													}
												}
												Ext.Ajax.request({
													url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO403_01_IUD',
													method: 'POST',
													timeout: 600000,
													params: { 
														data: Ext.util.JSON.encode(records)
													},
													success: function (response) {

													},
													failure : function(){
														isThere = true;
														return;
													}
												});
											} 

											if (isThere) {
												Ext.Msg.alert(replaceLocale('알림'), replaceLocale(btn.text + '하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요'));											
												me.getView().getEl().unmask();
												return;
											}

											showToast(replaceLocale('알림'), replaceLocale(btn.text + ' 되었습니다.'));	
											me.getView().getEl().unmask();										
											win.close();
											me.onView();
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
									text: replaceLocale('관리번호'),
									dataIndex: 'SEQ',
								},
								{
									text: replaceLocale('한국어'),
									flex: 1,
									dataIndex: 'KO',
								},
								{
									text: replaceLocale('영어'),
									flex: 1,
									dataIndex: 'EN',
								},
								{
									text: replaceLocale('중국어'),
									flex: 1,
									dataIndex: 'CN',
								},
								{
									text: replaceLocale('베트남어'),
									flex: 1,
									dataIndex: 'VN',
								},
								{
									text: replaceLocale('태국어'),
									flex: 1,
									dataIndex: 'TH',
								},
								
							]						
						}
					]
				}
			]
		});
		win.show();
	}
	
});