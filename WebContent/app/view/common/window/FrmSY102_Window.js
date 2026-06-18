Ext.define('iPlusERP.view.common.window.FrmSY102_Window', {
	extend: 'Ext.window.Window',
	xtype: 'FrmSY102_Window',
	title: '서브폴더',
	width: 480,
	height: 400,

	scrollable: false,
	layout: 'fit',
	requires: [
		'iPlusERP.controller.common.window.FrmSY102_Window_CT',
		//		'iPlusERP.store.common.window.FrmSY102_Window_ST'
	],
	controller: 'FrmSY102_Window_CT',
	viewModel: {
		//		type: 'FrmSY102_Window_VM'
	},
	dockedItems: [
		{
			xtype: 'commonToolbar3'
		}
	],
	items: [
		{
			xtype: 'form',
			margin: 5,
			items: [
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							reference: 'field_01',
							fieldLabel: '시스템명',
							margin: '0 5 0 0',
							labelSeparator: '',
							labelWidth: 80,
							flex: 1,
							readOnly: true,
							readOnlyCls: 'fieldReadOnlyCls',
							value: 'My Office'
						},
						{
							xtype: 'textfield',
							reference: 'field_02',
							width: 80,
							readOnly: true,
							readOnlyCls: 'fieldReadOnlyCls'
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					itemId: 'fc_text',
					fieldLabel: '화면메뉴명',
					labelSeparator: '',
					labelWidth: 80,
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'textfield',
							reference: 'field_03',
							margin: '0 5 0 0',
							allowBlank: false,
							flex: 1
						},
						{
							xtype: 'textfield',
							reference: 'field_10',
							margin: '0 5 0 0',
							flex: 1
						},
						{
							xtype: 'textfield',
							reference: 'field_04',
							width: 80,
							readOnly: true,
							readOnlyCls: 'fieldReadOnlyCls'
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							reference: 'field_05',
							fieldLabel: 'Form ID',
							margin: '0 5 0 0',
							labelSeparator: '',
							labelWidth: 80,
							allowBlank: false,
							flex: 1
						},
						{
							xtype: 'textfield',
							reference: 'field_06',
							width: 80,
							readOnly: true,
							readOnlyCls: 'fieldReadOnlyCls'
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textareafield',
							reference: 'field_07',
							fieldLabel: '프로그램설명',
							labelSeparator: '',
							labelWidth: 80,
							flex: 1
						},
						{
							xtype: 'textfield',
							reference: 'field_08',
							hidden: true
						},
						{
							xtype: 'textfield',
							reference: 'field_09',
							hidden: true
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'checkboxgroup',
							reference: 'cbg_01',
							fieldLabel: '기본기능',
							labelSeparator: '',
							labelWidth: 80,
							flex: 1,
							columns: 7,
							vertical: true,
							items: [
								{ boxLabel: '신규', name: 'rb', inputValue: '01' },
								{ boxLabel: '조회', name: 'rb', inputValue: '02' },
								{ boxLabel: '저장', name: 'rb', inputValue: '03' },
								{ boxLabel: '삭제', name: 'rb', inputValue: '04' },
								{ boxLabel: '인쇄', name: 'rb', inputValue: '05' },
								{ boxLabel: '엑셀', name: 'rb', inputValue: '06' },
								{ boxLabel: '배열용', name: 'rb', inputValue: '00', checked: true, hidden: true }
							],
							listeners: {
								change: 'onChange'
							}
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					hidden: true,
					items: [
						{
							xtype: 'checkboxgroup',
							reference: 'cbg_02',
							fieldLabel: '항목기능',
							labelSeparator: '',
							labelWidth: 80,
							flex: 1,
							columns: 7,
							vertical: true,
							items: [
								{ boxLabel: '거래처', name: 'rb', inputValue: '01' },
								{ boxLabel: '단가', name: 'rb', inputValue: '02' },
								{ boxLabel: 'BOM조회', name: 'rb', inputValue: '03' },
								{ boxLabel: 'BOM편집', name: 'rb', inputValue: '04' },
								{ boxLabel: '창고재고', name: 'rb', inputValue: '05' },
								{ boxLabel: '배열용', name: 'rb', inputValue: '00', checked: true, hidden: true }
							],
							listeners: {
								change: 'onChange'
							}
						}
					]
				}
			]
		}
	]
});