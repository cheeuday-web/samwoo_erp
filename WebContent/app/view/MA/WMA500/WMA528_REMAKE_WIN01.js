Ext.define('iPlusERP.view.MA.WMA500.WMA528_REMAKE_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WMA528_REMAKE_WIN01',
	title: '가용LOT',
    closeToolText: '닫기',
	width: 800,
	height: 600,
	modal: true,
	resizable: false,
	maximizable: false, 
	monitorResize: true,
	scrollable: true,
	controller: 'WMA528_REMAKE_WIN01_CT',	
    viewModel: 'FrmSY114_Window_ST',
    layout: 'fit',
	items: [
		{ 
			xtype: 'grid',
			itemId: 'grid_01',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: false
			},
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
					text: '창고명'
				},
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_CODE',
					text: '품목코드',
					width: gColdWidth_MaterialCode
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
					width: gColdWidth_MaterialName
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_SPEC',
                    text: '규격',
					width: gColdWidth_MaterialSpec
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'PART_NO',
                    text: 'Part No',
					width: gColdWidth_PartNo
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MANUFACTORY',
                    text: '제조사',
					width: gColdWidth_Manufactory
                },
				{
					xtype: 'gridcolumn',
                    dataIndex: 'LOT_NO',
					text: 'Lot No',
					width: 80
				},
				{
					xtype: 'numbercolumn',
		            align: 'end',
		            header: '재고량',
					dataIndex: 'STOCK_QTY',
					width: 80,
					editor: {
						xtype: 'numberfield'
					}
				}
			]
		}
	]
});