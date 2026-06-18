Ext.define('iPlusERP.view.CO.WCO100.WCO101_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WCO101_WIN01',
	title: '항목 선택',
	width: 300,
	height: 500,
	modal: true,
	resizable: false,
	scrollable: true,	
    closeToolText: '닫기',
    layout: 'fit',
//	requires: [
//		'iPlusERP.controller.CO.WCO100.WCO101_WIN01_CT',
//		'iPlusERP.store.CO.WCO100.WCO101_WIN01_ST'
//	],
	controller: 'WCO101_WIN01_CT',
	viewModel: {
		type: 'WCO101_WIN01_ST'
    },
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
				enableTextSelection: false
			},
			listeners: {
				itemdblclick: 'onitemdblclick'
			},
            tbar: [
            	{
					xtype: 'fieldset',
					width: '100%',
					title: replaceLocale(''),
					collapsible: true,
					layout: {
						type: 'vbox',
						align: 'stretch'
					},
					defaults: {
						anchor: '100%',
						flex: 1,
						fieldDefaults: {
                            labelSeparator: ''
						},
					},
					items: [
						{
							xtype: 'fieldcontainer',
                            margin: '0 5 0 0',
							items: [
								{
									xtype: 'combo',
									fieldLabel: '구 분',
									labelSeparator: '',
									labelWidth: 60,
									width: 245,
									margin: '0 0 -8 0',
		                            labelAlign: 'right',
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCOMBO_01}'
									},
									editable: false,          
									listeners: {
										change: 'onchange'
									}
								},
								{
									xtype: 'textfield',
									itemId: 'tfield_01',
		                            fieldLabel: '코 드 명',
		                            labelSeparator: '',
		                            labelWidth: 60,
									width: 245,       
		                            labelAlign: 'right',                 
		                            enableKeyEvents: true,
									listeners: {
										keypress: 'onkeypress'
									},
									margin: '10 0 0 0',
								}								
							]
						}
					]
            		
            	},
			],
			columns: [
				{ 
					xtype: 'rownumberer',
					menuDisabled: true,
					sortable: false
				},
				{
					text: '코드',
					width: 60,
					style: 'text-align:center;',
					align: 'center',
					menuDisabled: true,
					sortable: false,
					hidden: true,
					dataIndex: 'CODE_ID2'
				},
				{
					text: '코드명',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'CODE_NAME_FULL'
				}
			]
		}
	]
});