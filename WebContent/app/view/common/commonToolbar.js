Ext.define('iPlusERP.view.common.commonToolbar', {
	extend: 'Ext.toolbar.Toolbar',
	xtype: 'commonToolbar',
	initComponent: function() {
		var me = this;
		Ext.applyIf(me, {
			items: [
				{
					xtype: 'depthComponent'
				},
				'->',
				{	
					text: replaceLocale('신규'),  
					itemId: 'onNew',
					ui: 'default-small',
					iconCls: 'far fa-plus-square',
					margin: '0 5 0 0',
					listeners: {
						click: 'onNew'
					}
				},
				{
					text: replaceLocale('조회'),
					itemId: 'onView',
					ui: 'default-small',
					iconCls: 'fas fa-search',
					margin: '0 5 0 0',
					listeners: {
						click: 'onView'
					}
				},
				{
					text: replaceLocale('저장'),  
					itemId: 'onReg',
					ui: 'default-small',
					iconCls: 'far fa-save',
					margin: '0 5 0 0',
					listeners: {
						click: 'onReg'
					}		
				},
				{
					text: replaceLocale('삭제'),
					itemId: 'onDelete',
					ui: 'default-small',
					iconCls: 'far fa-trash-alt',
					margin: '0 5 0 0',
					listeners: {
						click: 'onDelete'
					}
				},
				{
					text: replaceLocale('인쇄'),  
					itemId: 'onPrint',
					ui: 'default-small',
					iconCls: 'fas fa-print',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onPrint'
					}
				},
				{
					text: '엑셀',  
					itemId: 'onExcel',
					ui: 'default-small',
					iconCls: 'x-fas fa-file-excel',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onExcel'
					}
				},
				{
					text: '도움말',  
					itemId: 'onManual',
					iconCls: 'x-fas fa-exclamateion-circle',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onManual'
					}
				},
				{
					xtype: 'closeButton'
				}
			]
		});
		
		me.callParent(arguments);
	}
});