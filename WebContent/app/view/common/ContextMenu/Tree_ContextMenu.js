var me;
Ext.define('iPlusERP.view.common.ContextMenu.Tree_ContextMenu', {
	extend: 'Ext.menu.Menu',
	hideMode: 'display',
	width: 155,
	frameHeader: false,
	initComponent: function() {
		me = this;
		Ext.applyIf(me, {
			items: [
				{
					xtype: 'menuitem',
					itemId: 'Sys_Sub_Folder_New',
					text: replaceLocale('서브폴더 추가'),
					iconCls: 'fas fa-folder-plus',
					handler: me.onSys_Sub_Folder_New
				},
				{
					xtype: 'menuitem',
					itemId: 'Sys_Menu_New',
					text: replaceLocale('메뉴화면 추가'),
					iconCls: 'fas fa-bars',
					handler: me.onSys_Menu_New
				},
				{
			        xtype: 'menuseparator'
			    },
				{
					xtype: 'menuitem',
					itemId: 'Sys_Menu_Update',
					text: replaceLocale('수정'),
					iconCls: 'far fa-edit',
					handler: me.onSys_Menu_Update
				},
				{
					xtype: 'menuitem',
					itemId: 'Sys_Menu_Delete',
					text: replaceLocale('삭제'),
					iconCls: 'far fa-minus-square',
					handler: me.onSys_Menu_Delete
				},
				{
			        xtype: 'menuseparator'
			    },
				{
					xtype: 'menuitem',
					itemId: 'Sys_Menu_FAV',
					text: replaceLocale('즐겨찾기'),
					iconCls: 'far fa-star',
					handler: me.onSys_Menu_FAV
				},
				{
					xtype: 'menuitem',
					itemId: 'Sys_Menu_Order',
					text: replaceLocale('메뉴위치 조정'),
					iconCls: 'fas fa-sort',
					handler: me.onSys_Menu_Order
				},
				{
					xtype: 'menuitem',
					itemId: 'Sys_Memu_Export',
					text: replaceLocale('메뉴정보 업데이트'),
					iconCls: 'fas fa-sync-alt',
					handler: me.onSys_Memu_Export
				},
				// {
				// 	xtype: 'menuitem',
				// 	itemId: 'Sys_Menu_Property',
				// 	text: '등록정보',
				// 	iconCls: 'x-fas fa-info-circle',
				// 	handler: me.onSys_Menu_Property
				// }
			]
		});
		
		me.callParent(arguments);
		
		me.on({
			scope: this,
			afterLayout: me.onafterLayout
		});
	},
	
	onafterLayout: function() {
		var tree = Ext.ComponentQuery.query('Tree')[0];
		var sm = tree.getSelectionModel().getSelection()[0];
		
		if (!gSuperUser) {
			me.getComponent('Sys_Sub_Folder_New').setDisabled(true);
			me.getComponent('Sys_Menu_New').setDisabled(true);
			me.getComponent('Sys_Menu_Update').setDisabled(true);
			me.getComponent('Sys_Menu_Delete').setDisabled(true);
			me.getComponent('Sys_Menu_Order').setDisabled(true);
			// me.getComponent('Sys_Menu_Property').setDisabled(true);
		} else {
			if (sm.get('id') == 'W0019') {
				me.getComponent('Sys_Sub_Folder_New').setDisabled(true);
				me.getComponent('Sys_Menu_New').setDisabled(true);
				me.getComponent('Sys_Menu_Update').setDisabled(true);
				me.getComponent('Sys_Menu_Delete').setDisabled(true);
				me.getComponent('Sys_Menu_Order').setDisabled(true);
				// me.getComponent('Sys_Menu_Property').setDisabled(true);
				me.getComponent('Sys_Menu_FAV').setDisabled(false);
				return;
			}
			
			if (sm.get('depth') == 0) {
				me.getComponent('Sys_Sub_Folder_New').setDisabled(false);
				me.getComponent('Sys_Menu_New').setDisabled(true);
				me.getComponent('Sys_Menu_Update').setDisabled(true);
				me.getComponent('Sys_Menu_Delete').setDisabled(true);
				me.getComponent('Sys_Menu_Order').setDisabled(false);
				// me.getComponent('Sys_Menu_Property').setDisabled(true);
				me.getComponent('Sys_Menu_FAV').setDisabled(true);
			} else if (sm.get('depth') == 1) {
				me.getComponent('Sys_Sub_Folder_New').setDisabled(true);
				me.getComponent('Sys_Menu_New').setDisabled(false);
				me.getComponent('Sys_Menu_Update').setDisabled(false);
				me.getComponent('Sys_Menu_Delete').setDisabled(false);
				me.getComponent('Sys_Menu_Order').setDisabled(false);
				// me.getComponent('Sys_Menu_Property').setDisabled(true);
				me.getComponent('Sys_Menu_FAV').setDisabled(true);
			} else {
				me.getComponent('Sys_Sub_Folder_New').setDisabled(true);
				me.getComponent('Sys_Menu_New').setDisabled(true);
				me.getComponent('Sys_Menu_Update').setDisabled(sm.get('MENU_GUBUN') == '01' ? false : true);
				me.getComponent('Sys_Menu_Delete').setDisabled(sm.get('MENU_GUBUN') == '01' ? false : true);
				me.getComponent('Sys_Menu_Order').setDisabled(true);
				// me.getComponent('Sys_Menu_Property').setDisabled(false);
				me.getComponent('Sys_Menu_FAV').setDisabled(sm.get('WRITE_S') == '1' ? false : true);
			}
		}
	},
	
	onSys_Sub_Folder_New: function() {
		var tree = Ext.ComponentQuery.query('Tree')[0];
		
		var win;				
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmSY102_Window');
			win.fireEvent('onSys_Sub_Folder_New', tree);
		}
		win.show();
	},
	
	onSys_Menu_New: function() {
		var tree = Ext.ComponentQuery.query('Tree')[0];
		
		var win;				
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmSY102_Window');
			win.fireEvent('onSys_Menu_New', tree);
		}
		win.show();
	},
	
	onSys_Menu_Update: function() {
		var tree = Ext.ComponentQuery.query('Tree')[0];
		
		var win;				
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmSY102_Window');
			win.fireEvent('onSys_Menu_Update', tree);
		}
		win.show();
	},
	
	onSys_Menu_Delete: function() {
		var tree = Ext.ComponentQuery.query('Tree')[0];
		var sm = tree.getSelectionModel().getSelection()[0];
		var store = tree.getStore();
		
		var msg = '';
		
		if (sm.get('depth') == 1) {
			msg = replaceLocale('이 서브폴더를 삭제하시겠습니까?') + '<br><i class="far fa-folder fa-lg"></i>&nbsp' + sm.get('text');
		} else {
			msg = replaceLocale('이 메뉴를 삭제하시겠습니까?') +  '<br><i class="fas fa-bars  fa-lg"></i>&nbsp' + sm.get('text');
		}
		
		if (sm) {
			Ext.MessageBox.show({
				title: replaceLocale('알림'),
				msg: msg,
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.INFO,
				fn: function(btn){
					if (btn == 'yes'){
						if (sm.get('depth') == 1) {
							sm.set('DEPTH', '1');
						} else {
							sm.set('DEPTH', '0');
						}
						sm.set('IUD', 'D');
						sm.set('OPMAN_CODE', gUserId);
						sm.parentNode.removeChild(sm);
						store.sync();
					}
				}
			});
		}
	},
	
	onSys_Menu_Order: function() {
		var tree = Ext.ComponentQuery.query('Tree')[0];
		var sm = tree.getSelectionModel().getSelection()[0];
		
		var win;				
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmSY103_Window');
			if (sm.get('depth') == 0) {
				win.fireEvent('onView', tree, '0');
			} else {
				win.fireEvent('onView', tree, '1');
			}
		}
		win.show();
	},
	
	onSys_Memu_Export: function() {
		var tree = Ext.ComponentQuery.query('Tree')[0];
		var store = tree.getStore();
		
		store.reload();
	},
	
	onSys_Menu_Property: function() {
		var tree = Ext.ComponentQuery.query('Tree')[0];
		
		var win;				
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmSY104_Window');
			win.fireEvent('onView', tree);
		}
		win.show();
	},

	onSys_Menu_FAV: function () {
		const tree = Ext.ComponentQuery.query('Tree')[0];
		const sm = tree.getSelectionModel().getSelection()[0];

		var items = {
			FACTORY_CODE: gFactoryCode,
			ORGIN_MOCODE: '00000',
			ORGIN_MYCODE: sm.get('id'),
			MOCODE: '00000',
			MYCODE: sm.get('id'),
			PNAME: sm.get('text'),
			VIEW_SEQ: 0,
			FORMNAME: sm.get('viewType'),
			OPMAN_CODE: gUserId,
			IUD: 'IU'
		}

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_TREE_FAV_IUD',
			method: 'POST',
			params: { 
				data: Ext.util.JSON.encode(items)
			},
			success: function (response) {
				var obj = Ext.JSON.decode(response.responseText);
				
				sm.set('FAV_MOCODE', sm.get('FAV_MOCODE') == '' ? '00000' : sm.get('FAV_MOCODE'));
				sm.set('FAV_MYCODE', sm.get('id'));
				sm.set('iconCls', 'x-fa fa-star');
				me.onSet_TreeFav(tree, sm);
			},
			failure : function(){
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('즐겨찾기 하는중에 문제가 발생하였습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
				return;
			}
		});		
	},

	onSet_TreeFav: function (tree, sm) {
		var win = Ext.create('Ext.window.Window', {
			title: replaceLocale('즐겨찾기'),
			width: 400,
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			bodyPadding: 10,
			modal: true,
			items: [
				{
					xtype: 'textfield',
					itemId: 'tf_Text',
					fieldLabel: replaceLocale('이름'),
					labelSeparator: '',
					labelAlign: 'right',
					labelWidth: 60,
					flex: 1,
					value: sm.get('text')
				},
				{
					xtype: 'combo',
					itemId: 'cbo_Folder',
					fieldLabel: replaceLocale('폴더'),
					labelSeparator: '',
					labelAlign: 'right',
					queryMode: 'local',
					displayField: 'CODE_NAME',
					valueField: 'CODE_ID',
					labelWidth: 60,
					flex: 1
				}
			],
			buttons: [
				{
					text: replaceLocale('더보기'),
					ui: 'btnCls_other5',
					handler: function (btn) {
						me.onMove_Other(tree, win, sm);
					}
				},
				'->',
				{
					text: replaceLocale('완료'),
					handler: function (btn) {
						me.onSave_TreeFav(win, sm);
					}
				},
				{
					text: replaceLocale('제거'),
					ui: 'btnCls_other5',
					handler: function (btn) {
						me.onDel_TreeFav(win, sm);
					}
				}
			],
			listeners: {
				boxready: function (win) {
					var store = Ext.create('Ext.data.Store', {
						proxy: {
							type: 'ajax',
							url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_TREE_FAV',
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
					});

					store.load({
						params: {
							FACTORY_CODE: gFactoryCode,
							EMPLOYEE_NO: gUserId
						},
						callback: function (records, op, success) {
							if (success) {
								win.down('#cbo_Folder').setStore(store);

								win.down('#cbo_Folder').setValue(sm.get('FAV_MOCODE'));
								win.down('#cbo_Folder').tagMocode = sm.get('FAV_MOCODE');
								win.down('#cbo_Folder').tagMycode = sm.get('FAV_MYCODE');
								win.down('#cbo_Folder').tagSeq = sm.get('FAV_SEQ');
							}
						}
					});
				}
			}
		});
		win.show();
	},

	onMove_Other: function (tree, win, sm) {
		gMocode = 'ROOT';
		var store = Ext.create('Ext.data.TreeStore', {	
			autoLoad: false,
			autoSync: false,
			root: { 
				id: gMocode,
				text: '즐겨찾기',
				expanded: true 
			},			
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2',
					read: Ext.manifest.api_url + "/com/navigation/tree2?USERID="+ gUserId + "&MOCODE=" + gMocode + "&FACTORY_CODE=" + gFactoryCode+ "&LANG_CD=" + window.localStorage.getItem('lang'),
					update: Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2',
					destroy: Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2'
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
		});
		
		var tree = Ext.ComponentQuery.query('Tree')[0];
		tree.setStore(store);

		win.close();
	},

	onSave_TreeFav: function (win, sm) {
		var items = {
			FACTORY_CODE: gFactoryCode,
			ORGIN_MOCODE: win.down('#cbo_Folder').tagMocode,
			ORGIN_MYCODE: win.down('#cbo_Folder').tagMycode,
			MOCODE: win.down('#cbo_Folder').getValue(),
			MYCODE: win.down('#cbo_Folder').tagMycode,
			PNAME: win.down('#tf_Text').getValue(),
			VIEW_SEQ: win.down('#cbo_Folder').tagSeq,
			FORMNAME: sm.get('viewType'),
			OPMAN_CODE: gUserId,
			IUD: 'U'
		}

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_TREE_FAV_IUD',
			method: 'POST',
			params: { 
				data: Ext.util.JSON.encode(items)
			},
			success: function (response) {
				var obj = Ext.JSON.decode(response.responseText);
				
				win.close();
			},
			failure : function(){
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('즐겨찾기 하는중에 문제가 발생하였습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
				return;
			}
		});
	},

	onDel_TreeFav: function (win, sm) {
		var items = {
			FACTORY_CODE: gFactoryCode,
			ORGIN_MOCODE: win.down('#cbo_Folder').tagMocode,
			ORGIN_MYCODE: win.down('#cbo_Folder').tagMycode,
			MOCODE: win.down('#cbo_Folder').getValue(),
			MYCODE: win.down('#cbo_Folder').tagMycode,
			PNAME: win.down('#tf_Text').getValue(),
			VIEW_SEQ: 0,
			OPMAN_CODE: gUserId,
			IUD: 'D'
		}

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_TREE_FAV_IUD',
			method: 'POST',
			params: { 
				data: Ext.util.JSON.encode(items)
			},
			success: function (response) {
				var obj = Ext.JSON.decode(response.responseText);
				
				sm.set('FAV_MOCODE', '');
				sm.set('FAV_MYCODE', '');
				sm.set('iconCls', 'x-fa fa-minus');
				win.close();
			},
			failure : function(){
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('즐겨찾기 제거하는중에 문제가 발생하였습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
				return;
			}
		});
	}
});