Ext.define('iPlusERP.view.MA.WMA100.WMA173Window', {
	extend: 'Ext.window.Window',
	xtype: 'WMA173Window',
	title: '전표 구분',
    width: 300,
	height: 500,
	modal: true,
	resizable: false,
	maximizable: true, 
	scrollable: true,	
    closeToolText: '닫기',
    layout: 'fit',

	controller: 'WMA173Window',	
	viewModel: {
		type: 'WMA173Window'
    },
	items: [
		{
            xtype: 'gridpanel',
            itemId: 'gridStatement',
			flex: 1,
			bind: {
				store: '{gridStore_Statement}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: true,
                // listeners: {
                //     refresh: function(dataview) {
                //         Ext.each(dataview.panel.columns, function(column) {
                //             column.autoSize();
                //         });
                //     }
                // }
			},
			listeners: {
				itemdblclick: 'onitemdblclick'
			},
			tbar: [
				{
					xtype: 'fieldcontainer',
					flex: 1,
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'tbspacer',
							flex: 1
						},
						{
							xtype: 'textfield',
							itemId: 'tf_Search',
							fieldLabel: '통합검색',
							labelAlign: 'right',
							labelSeparator: '',
							labelWidth: 60,
							align: 'center',
							checkChangeBuffer: 300,         
                            enableKeyEvents: true,		
                            readOnly: true,
							triggers: {
	                            clear: {
	                                cls: 'x-form-clear-trigger',
	                                handler: 'onClearTriggerClick',
	                                hidden: true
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
					width: 50
				},
				{
					text: '전표 이름',
					flex: 1,
					align: 'center',
					dataIndex: 'TAC_NAME'
				},
            ]
        },
	]
});