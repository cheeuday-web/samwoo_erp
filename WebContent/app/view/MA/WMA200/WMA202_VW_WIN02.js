Ext.define('iPlusERP.view.MA.WMA200.WMA202_VW_WIN02', {
	extend: 'Ext.window.Window',
	xtype: 'WMA202_VW_WIN02',
	title: '납품처 선택',
    height: 500,
    width: 750,
	modal: true,
	resizable: false,
	scrollable: true,	
    closeToolText: '닫기',
    
	requires: [
		'iPlusERP.controller.MA.WMA200.WMA202_CT_WIN02',
		'iPlusERP.store.MA.WMA200.WMA202_ST_WIN02'
	],
	controller: 'WMA202_CT_WIN02',
	viewModel: {
		type: 'WMA202_ST_WIN02'
    },
        
    layout: {
    	type: 'vbox',
    	align: 'stretch'
    },

    items: [
        {
            xtype: 'gridpanel',
            itemId : 'WMA202_VW_grid',
            flex: 1,
            padding: 10,
            bind : {
            	store : '{store_01}'
            },
			listeners: {
				itemdblclick: 'onitemdblclick'
			},
            dockedItems: [
                {
                    xtype: 'toolbar',
                    dock: 'top',
                    padding: '0 0 10 0',
                    items: [
                        {
                            xtype: 'fieldset',
                            flex: 1,
                            margin: 0,
                            collapsible: true,
                            title: '',
                            layout: {
                                type: 'hbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    margin: 0,
                                    fieldLabel: 'Label',
                                    hideLabel: true,
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch',
                                        padding: '0 0 1px 0'
                                    },
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            itemId : 'WMA202_VW_WIN02_tfVendor',
                                            margin: '0 25px 0 0',
                                            fieldLabel: '납품처',
                                            labelAlign: 'right',
                                            labelSeparator: ' ',
                                            labelWidth: 60,
                                            text : ' '
                                        },
//                                        {
//                                            xtype: 'button',
//                                            text: '조회'
//                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    style: 'text-align:center;',
                    align: 'center',
                    dataIndex: 'string',
                    text: ''
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 150,
                    dataIndex: 'GETSPOT',
                    text: '납품처'
                },
                {
                    xtype: 'gridcolumn',
                    flex: 1,
                    style: 'text-align:center;',
                    dataIndex: 'GETADD',
                    text: '주소'
                }
            ]
        }
    ]

});