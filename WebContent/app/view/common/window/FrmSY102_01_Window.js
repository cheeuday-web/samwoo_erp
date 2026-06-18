Ext.define('iPlusERP.view.common.window.FrmSY102_01_Window', {
	extend: 'Ext.window.Window',
	xtype: 'FrmSY102_01_Window',
	title: '서브폴더',
	width: 300,
	height: 500,
	layout: 'fit',
	modal: true,
	resizable: false,
	maximizable: true, 
	monitorResize: true,
	scrollable: true,		
	requires: [
		'iPlusERP.controller.common.window.FrmSY102_01_Window_CT',
		'iPlusERP.store.common.window.FrmSY102_01_Window_ST'
	],
	controller: 'FrmSY102_01_Window_CT',	
	viewModel: {
		type: 'FrmSY102_01_Window_VM'
    },
	items: [
		{ 
			xtype: 'grid',
			reference: 'grid',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true,
				getRowClass: function (record) {
					return 'boldText';
				}
			},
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
					dataIndex: 'MYCODE'
				},
				{
					text: '항목',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'PNAME',
					renderer: 'onRednerer_01'
				}
			],
/*			tbar: [
				{
            		xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
                            id: 'tfFrmSY108_Window_01',
                            margin: '0 25 0 0',
                            fieldLabel: '항 목 명',
                            labelSeparator: ' ',
                            labelWidth: 60,		                            
                            enableKeyEvents: true,
							
							triggers: {
	                            clear: {
	                                cls: 'x-form-clear-trigger',
	                                handler: 'onClearTriggerClick',
	                                hidden: true
	                            }
	                        },
	                        
							listeners: {
								keyup: 'onKeyup_01',
								keypress: 'onKeyPress',
	                            render: function(field) {
	                                this.searchField = field;
	                            }
							}
						}
					]
            	}
			],*/
			listeners: {
				itemdblclick: 'onitemdblclick'
			}
		}
	]
});