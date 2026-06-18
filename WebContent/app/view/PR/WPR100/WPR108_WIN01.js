Ext.define('iPlusERP.view.PR.WPR100.WPR108_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WPR108_WIN01',
	title: '공정 선택',
	width: 500,
	height: 500,
	modal: true,
	resizable: false,
	scrollable: true,
	closeToolText: '닫기',
	layout: {
		type: 'hbox',
		align: 'stretch'
	},
	controller: 'WPR108_WIN01Controller',
	viewModel: {
		type: 'WPR108_WIN01_ST'
	},
	items: [
		{
			xtype: 'gridpanel',
			itemId: 'grid_01',
			flex: 1,
			bind: {
				store: '{gridStore_01}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: true
			},
			tbar: [
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					margin: '0 0 1 0',
					items: [
						{
							xtype: 'textfield',
							itemId: 'tf_Search',
							fieldLabel: '공정명',
							labelAlign: 'right',
							labelSeparator: '',
							labelWidth: 60,
							enableKeyEvents: true,
							triggers: {
								clear: {
									cls: 'x-form-clear-trigger',
									handler: 'onClearTrigger',
									hidden: true
								}
							},
							listeners: {
								render: function (field) {
									this.searchField = field;
								},
								keypress: 'onkeypress'
							}
						}
					]
				}
			],
			columns: [
				{
					xtype: 'rownumberer',
					text: 'No',
					style: 'text-align:center;',
					align: 'center',
					width: gColdWidth_RowNumber3,
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'WORK_CODE',
					text: '공정코드',
					style: 'text-align:center;',
					align: 'left',
					width: 120,
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'WORK_NAME',
					text: '공정명',
					style: 'text-align:center;',
					align: 'left',
					flex: 1,
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'WORKCENTER_CODE',
					text: '작업장코드',
					style: 'text-align:center;',
					align: 'left',
					hidden: true
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'WORKCENTER_NAME',
					text: '작업장명',
					style: 'text-align:center;',
					align: 'left',
					flex: 1,
					menuDisabled: true,
					sortable: false
				}
			],
			listeners: {
				itemdblclick: 'onItemDblClick'
			}
		}
	]
});