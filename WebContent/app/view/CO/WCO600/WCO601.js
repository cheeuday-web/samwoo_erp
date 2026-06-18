Ext.define('iPlusERP.view.CO.WCO600.WCO601', {
	extend: 'Ext.panel.Panel',
	xtype: 'WCO601',	
	title: '수리업체 등록',

	controller: 'WCO601',
	
	viewModel: {
		type: 'WCO601',        
        data: {
			MODULE_ID: 'A0000',
			FORM_ID: 'WCO601'
        }
	},
	
	layout: 'fit',
	
    dockedItems: [
		{
			xtype: 'toolbar',
			docked: 'top',
			listeners: {
                boxready: 'onBoxReady_ToolBar'
			},
			items: [
				{
				   xtype: 'depthComponent'
				},
				'->',
				{
					xtype: 'button',
					itemId: 'onNew',
					text: replaceLocale('신규'),
					iconCls: 'x-fas fa-plus',
					ui: 'default-small',
					margin: '0 5 0 0',
					listeners: {
						click: 'onNew'
					},
					hidden: true
				},
				{
					xtype: 'button',
					itemId: 'onView',
					text: replaceLocale('조회'),
					iconCls: 'x-fas fa-search',
					ui: 'default-small',
					margin: '0 5 0 0',
					listeners: {
						click: 'onView'
					},
					hidden: true
				},
				{
					xtype: 'button',
					itemId: 'onReg',
					text: replaceLocale('저장'),
					iconCls: 'x-fas fa-save',
					ui: 'default-small',
					margin: '0 5 0 0',
					listeners: {
						click: 'onReg'
					},
					hidden: true
				},
				{
					xtype: 'closeButton'
				}
			]
		}
	],
	
	items: [
		{
			xtype: 'grid',
			itemId: 'grid_RC',
			flex: 1,
			bind: {
				store: '{gridStore_RC}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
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
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('삭제'),
					dataIndex: 'DELETE',
					renderer: function (value, meta, record) {
						if (record.get('BONSA_FLAG')) {
							meta.tdCls = 'x-item-disabled';
						}
						return new Ext.grid.column.Check().renderer(value);
					},
					listeners: {
						checkchange: function (checkcolumn, rowIndex, checked, eOpts) {
						   var grid = checkcolumn.up('grid');
						   var store = grid.getStore();
						   var record = store.getAt(rowIndex);

						   if (record.crudState == 'C') {
							  	record.set('SYS_ID', gSysId);
							  	record.set('OPMAN_CODE', gUserId);
							  	record.set('IUD', 'D');
								record.drop();
							//   store.remove(record);
						   }
						},
					}	  
				},
				{
					text: replaceLocale('<font color="#FF006C">*</font> 수리업체명'),
					width: 250,
					dataIndex: 'RC_NAME',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('설명'),
					width: 500,
					dataIndex: 'RC_ETC',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('본사여부'),
					width: 80,
					dataIndex: 'BONSA_FLAG',
					disabled: true
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('사용'),
					dataIndex: 'USE_YN',
					renderer: function (value, meta, record) {
						if (record.get('BONSA_FLAG')) {
							meta.tdCls = 'x-item-disabled';
						}
						return new Ext.grid.column.Check().renderer(value);
					}
				},
				{
					text: replaceLocale('등록자'),
					align: 'center',
					dataIndex: 'RC_CREATE_NAME'
				},
				{
					text: replaceLocale('등록일'),
					align: 'center',
					dataIndex: 'RC_CREATE_DATE',
					renderer: function (value) {
						if (value) {
							return value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8);
						}
					}
				}
			]
		}
	]
});