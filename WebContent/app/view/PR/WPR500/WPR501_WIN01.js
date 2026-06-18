Ext.define('iPlusERP.view.PR.WPR500.WPR501_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WPR501_WIN01',
	title: '작업자 선택',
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
	controller: 'WPR501_WIN01Controller',
     viewModel: {
         type: 'WPR501_WIN01_ST'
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
							fieldLabel: '통합검색',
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
	                            render: function(field) {
	                                this.searchField = field;
	                            }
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
					dataIndex: 'WORK_TEAM_NAME',
					text: '부서명',
					style: 'text-align:center;',
					align: 'left',
					width: 120,
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'SEARCH_ITEM_NAME',
					text: '작업자명',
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