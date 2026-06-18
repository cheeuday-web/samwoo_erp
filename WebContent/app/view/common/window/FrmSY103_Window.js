Ext.define('iPlusERP.view.common.window.FrmSY103_Window', {
	extend: 'Ext.window.Window',
	xtype: 'FrmSY103_Window',
	title: '메뉴조정',
	width: 300,
	height: 500,
	layout: 'fit',

	scrollable: true,
	controller: 'FrmSY103_Window_CT',
	viewModel: 'FrmSY103_Window_VM',
	dockedItems: [
		{
			xtype: 'commonToolbar3'
		}
	],
	items: [
		{
			xtype: 'grid',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
			viewConfig: {
				enableTextSelection: true,
				plugins: [{
					ptype: 'gridviewdragdrop'
				}],
				listeners: {
					drop: 'ondrop'
				}
			},
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					text: '프로그램명',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'PNAME'
				}
			]
		}
	]
});