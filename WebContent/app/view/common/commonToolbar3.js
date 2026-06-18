Ext.define('iPlusERP.view.common.commonToolbar3', {
	extend: 'Ext.toolbar.Toolbar',
	xtype: 'commonToolbar3',
	dock: 'bottom',
	ui: 'footer',
    items: [
    	'->',
		{
			text: replaceLocale('저장'),
			ui: 'default-small',
			itemId: 'onReg'
		},
		{
			text: replaceLocale('닫기'),
			ui: 'btnCls_other5',
			itemId: 'onClose'
		}
	]
});