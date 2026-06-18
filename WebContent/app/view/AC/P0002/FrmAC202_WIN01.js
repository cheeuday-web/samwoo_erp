Ext.define('iPlusERP.view.AC.P0002.FrmAC202_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'FrmAC202_WIN01',
	title: '정렬 변경',
	width: 300,
	height: 500,
	layout: 'fit',
	modal: true,
	resizable: false,
	maximizable: true, 
	monitorResize: true,
	scrollable: true,		
	controller: 'FrmAC202_WIN01_CT',
	viewModel: {
	  type: 'FrmAC202_WIN01_ST',
	},
	dockedItems: [
	    {
	      xtype: 'commonToolbar2',
	    },
	 ],
	items: [
		{ 
			xtype: 'grid',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: false,
				getRowClass: function (record) {
					return 'boldText';
				},
				plugins: [{
		            ptype: 'gridviewdragdrop'
		        }],
		        listeners: {
		        	drop: 'ondrop'
		        }
			},
			columns: [
				{ 
					xtype: 'rownumberer',
					menuDisabled: true,
					sortable: false,
					width: 35
				},
				{
					text: '계정코드',
					style: 'text-align:center;',
					align: 'center',
					width: 70,
					menuDisabled: true,
					sortable: false,
					dataIndex: 'ACT_CODE'
				},
				{
					text: '계정과목명',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'ACT_NAME'
				}
			]
		}
	]
});