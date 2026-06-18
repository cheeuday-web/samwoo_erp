Ext.define('iPlusERP.view.CO.WCO800.WCO800', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO800',
    controller: 'WCO800',
    viewModel: 'WCO800_ST',

    layout: 'fit',
	dockedItems: [
		{
			xtype: 'commonToolbar2',
		} 
	],
    items: [
    	{
            xtype: 'gridpanel',
            itemId: 'grid_01',
			bind: {
				store: '{store_01}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				overItemCls: 'row-over-color-none',
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				}
			],
            tbar: [
            	'->',
            	{
//            		xtype: 'addButton',
            		xtype: 'button',
					text: replaceLocale('행추가'),
					ui: 'btnCls_other2',
					handler: 'onBtnAddRow'
            	},
            	{
            		xtype: 'deleteButton',
					text: replaceLocale('행삭제'),
					ui: 'btnCls_other2'
            	}
            ],
            columns: [
            	{ 
					xtype: 'rownumberer',
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('삭제'),
					dataIndex: 'DELETE',
					listeners: {
						beforecheckchange: function (column, rowIndex, checked, record) {
							var grid = column.up('grid');
							var store = grid.getStore();
						}
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'TV_NAME',
					text: replaceLocale('TV명'),
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'SETUP_LOCATION',
					text: replaceLocale('위치'),
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					xtype: 'datecolumn',
					dataIndex: 'OPTIME',
					text: replaceLocale('등록일시'),
					format: 'Y/m/d H:i',
					width: 120,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'BASE_NAME',
					text: replaceLocale('등록자')
				},
            ]
        }
    ]
});