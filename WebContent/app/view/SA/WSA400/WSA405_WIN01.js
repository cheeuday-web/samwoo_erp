Ext.define('iPlusERP.view.SA.WSA400.WSA405_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WSA405_WIN01',
	title: replaceLocale('가용LOT'),

	width: 880,
	height: 600,
	controller: 'WSA405_WIN01_CT',
	viewModel: 'FrmSY114_Window_ST',

	layout: {
		type: 'vbox',
		align: 'stretch'
	},

	items: [
		{
			xtype: 'grid',
			itemId: 'grid_01',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
			// selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				//overItemCls: 'row-over-color-none'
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
			tbar: [
				'->',
				{
					xtype: 'button',
					itemId: 'btn_Apply',
					text: '적용',
					ui: 'btnCls_other2'
				}
			],
			columns: [
				{
					xtype: 'checkcolumn',
					text: '선택',
					dataIndex: 'SELECT',
					width: 40,
					headerCheckbox: true
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'WAREHOUSE_NAME',
					text: '창고명',
					align: 'center'
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_CODE',
					text: '품목코드',
					align: 'center',
					width: 90,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_NAME',
					text: '품목명',
					width: 160,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_SPEC',
					text: '규격',
					width: 130,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'PART_NO',
					text: 'Part No',
					width: 90,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MANUFACTORY',
					text: '제조사',
					width: 90,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'LOT_NO',
					text: 'Lot No',
					align: 'center',
					width: 100
				},
				{
					xtype: 'numbercolumn',
					align: 'end',
					header: '재고량',
					dataIndex: 'STOCK_QTY',
					width: 60,
					editor: null
				}
			]
		}
	]
});