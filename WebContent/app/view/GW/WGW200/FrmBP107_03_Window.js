Ext.define('iPlusERP.view.GW.WGW200.FrmBP107_03_Window', {
	extend: 'Ext.window.Window',
	xtype: 'FrmBP107_03_Window',
	id: 'FrmBP107_03_Window',
	title: '규정/서식 통제권한',
    width: 280,
	height: 300,
	padding: '0 0 0 0',
	layout: 'fit',
	modal: true,
	resizable: false,
//	maximizable: true, 
	monitorResize: true,
	scrollable: true,
	controller: 'FrmBP107_03_Window_CT',	
	dockedItems: [
		{
			xtype: 'commonToolbar3'
		}
	],
	viewModel: {
		type: 'FrmBP107_03_Window_VM'
    },
	items: [
		{
			xtype: 'form',
			id: 'formFrmBP107_03_Window',
			padding: '10 10 10 10',
			items: [
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							id: 'fieldValueFrmBP107_03_Window_01',
							itemId: 'BASE_NAME1',
							fieldLabel: '통제자1',
							cls: 'fielsetF003_02',
							labelSeparator: '',
							labelWidth: 60,
							width: 220,
							allowBlank: false,
							editable: false,

							triggers: {
	                            clear: {
	                                cls: 'x-form-clear-trigger',
	                                handler: 'onClearTriggerClick'
	                            }
	                        },
	                        
	                        listeners: {
	                        	change: function(field) {
	                        		var value = field.getValue();
	                        		
	                        		if (value.length > 0) {
	                        			field.getTrigger('clear').show();
	                        		} else {
	                        			field.getTrigger('clear').hide();
	                        		}
	                            }
	                        }
						},
						{
							xtype: 'button',
							glyph: 'xf067@FontAwesome',
							handler: 'onAddrMan1'
						},
						{
							xtype: 'textfield',
							itemId: 'EMPLOYEE_NO1',
							fieldLabel: '통제자1',
							cls: 'fielsetF003_02',
							labelSeparator: '',
							labelWidth: 60,
							width: 220,
							allowBlank: false,
							hidden: true
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							id: 'fieldValueFrmBP107_03_Window_02',
							itemId: 'BASE_NAME2',
							fieldLabel: '통제자2',
							cls: 'fielsetF003_02',
							labelSeparator: '',
							labelWidth: 60,
							width: 220,
							editable: false,

							triggers: {
	                            clear: {
	                                cls: 'x-form-clear-trigger',
	                                handler: 'onClearTriggerClick'
	                            }
	                        },
	                        
	                        listeners: {
	                        	change: function(field) {
	                        		var value = field.getValue();
	                        		
	                        		if (value.length > 0) {
	                        			field.getTrigger('clear').show();
	                        		} else {
	                        			field.getTrigger('clear').hide();
	                        		}
	                            }
	                        }
						},
						{
							xtype: 'button',
							glyph: 'xf067@FontAwesome',
							handler: 'onAddrMan2'
						},
						{
							xtype: 'textfield',
							itemId: 'EMPLOYEE_NO2',
							fieldLabel: '통제자2',
							cls: 'fielsetF003_02',
							labelSeparator: '',
							labelWidth: 60,
							width: 220,
							hidden: true
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							id: 'fieldValueFrmBP107_03_Window_03',
							itemId: 'BASE_NAME3',
							fieldLabel: '통제자3',
							cls: 'fielsetF003_02',
							labelSeparator: '',
							labelWidth: 60,
							width: 220,
							editable: false,

							triggers: {
	                            clear: {
	                                cls: 'x-form-clear-trigger',
	                                handler: 'onClearTriggerClick'
	                            }
	                        },
	                        
	                        listeners: {
	                        	change: function(field) {
	                        		var value = field.getValue();
	                        		
	                        		if (value.length > 0) {
	                        			field.getTrigger('clear').show();
	                        		} else {
	                        			field.getTrigger('clear').hide();
	                        		}
	                            }
	                        }
						},
						{
							xtype: 'button',
							glyph: 'xf067@FontAwesome',
							handler: 'onAddrMan3'
						},
						{
							xtype: 'textfield',
							itemId: 'EMPLOYEE_NO3',
							fieldLabel: '통제자3',
							cls: 'fielsetF003_02',
							labelSeparator: '',
							labelWidth: 60,
							width: 220,
							hidden: true
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							id: 'fieldValueFrmBP107_03_Window_04',
							itemId: 'BASE_NAME4',
							fieldLabel: '통제자4',
							cls: 'fielsetF003_02',
							labelSeparator: '',
							labelWidth: 60,
							width: 220,
							editable: false,

							triggers: {
	                            clear: {
	                                cls: 'x-form-clear-trigger',
	                                handler: 'onClearTriggerClick'
	                            }
	                        },
	                        
	                        listeners: {
	                        	change: function(field) {
	                        		var value = field.getValue();
	                        		
	                        		if (value.length > 0) {
	                        			field.getTrigger('clear').show();
	                        		} else {
	                        			field.getTrigger('clear').hide();
	                        		}
	                            }
	                        }
						},
						{
							xtype: 'button',
							glyph: 'xf067@FontAwesome',
							handler: 'onAddrMan4'
						},
						{
							xtype: 'textfield',
							itemId: 'EMPLOYEE_NO4',
							fieldLabel: '통제자4',
							fieldCls: 'dbFieldCls2',
							cls: 'fielsetF003_02',
							labelSeparator: '',
							labelWidth: 60,
							width: 220,
							hidden: true
						}
					]
				}
			]
		}
	]
});