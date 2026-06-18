Ext.define('iPlusERP.view.HR.WHR300.WHR302_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WHR302_WIN01',
	title: '항목 선택',
	width: 300,
	height: 500,

	requires: [
		'iPlusERP.controller.HR.WHR300.WHR302_WIN01_CT',
		'iPlusERP.store.HR.WHR300.WHR302_WIN01_ST'
	],
	controller: 'WHR302_WIN01_CT',
	viewModel: {
		type: 'WHR302_WIN01_ST'
	},

	layout: 'fit',
	items: [
		{
			xtype: 'grid',
			reference: 'grid',
			flex: 1,
			columnLines: true,
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				//overItemCls: 'row-over-color-none'
			},
			bind: {
				store: '{gridStore_01}',
			},
			columns: [
				{
					xtype: 'rownumberer',
					menuDisabled: true,
					sortable: false,
				},
				{
					text: '코드',
					width: 60,
					align: 'center',
					menuDisabled: true,
					sortable: false,
					hidden: true,
					dataIndex: 'DS_CODE',
				},
				{
					text: '항목',
					flex: 1,
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'DS_NAME'
				},
			],
			tbar: [
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							itemId: 'WHR302_WIN01_Window_01',
							fieldLabel: '항 목 명',
							enableKeyEvents: true,
							triggers: {
								clear: {
									cls: 'x-form-clear-trigger',
									handler: 'onClearTriggerClick',
									hidden: true,
								},
							},
							listeners: {
								keyup: 'onKeyup_01',
								render: function (field) {
									this.searchField = field;
								}
							}
						},
					],
				},
			],
			selModel: 'cellmodel'
		},
		{
			// grid 이름
			xtype: 'textfield',
			id: 'hvWrh302_Window_01',
			hidden: true,
		}
	],
	bbar: {
		ui: 'footer',
		items: [
			'->',
			{
				xtype: 'button',
				text: replaceLocale('닫기'),
				ui: 'btnCls_other5',
				listeners: {
					click: function (btn) {
						btn.up('window').close();
					},
				},
			},
		],
	},
});
