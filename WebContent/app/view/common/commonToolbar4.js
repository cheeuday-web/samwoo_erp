Ext.define('iPlusERP.view.common.commonToolbar4', {
	extend: 'Ext.toolbar.Toolbar',
	xtype: 'commonToolbar4',

	initComponent: function() {
		var me = this;
		
		Ext.applyIf(me, {
			items: [
				{
					xtype: 'depthComponent'
				},
				'->',
				{	
					xtype: 'button',
					text: replaceLocale('신규'),  
					itemId: 'onNew',
					iconCls: 'x-fas fa-plus',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onNew'
					}
				},
				{
					text: replaceLocale('조회'),					
					itemId: 'onView',
					iconCls: 'x-fas fa-search',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onView'
					}
				},
				{
					text: replaceLocale('저장'),  
					itemId: 'onReg',
					iconCls: 'x-fas fa-save',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onReg'
					}
				},
				{
					text: replaceLocale('삭제'),
					itemId: 'onDelete',
					iconCls: 'x-fas fa-trash',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onDelete'
					}
				},
				{
					text: replaceLocale('인쇄'),  
					itemId: 'onPrint',
					iconCls: 'x-fas fa-print',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onPrint'
					}
				},
				{
					text: '엑셀',  
					itemId: 'onExcel',
					iconCls: 'x-fas fa-file-excel',
					ui: 'default-small',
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
					hidden: true
				},
				{
					xtype: 'closeButton'
				},
				{
					xtype: 'checkbox',
					itemId: 'onAuthChk',
					hidden: true
				}
			]
		});
		
		me.callParent(arguments);
	}
});