Ext.define('iPlusERP.view.SA.WSA500.WSA501_WIN02', {
	extend: 'Ext.window.Window',
	xtype: 'WSA501_WIN02',
	title: '매출처선택',
	width: 1200,
	height: 700,
	modal: true,
	resizable: false,
	scrollable: true,
	closeToolText: '닫기',
	layout: {
		type: 'hbox',
		align: 'stretch'
	},
	requires: [
		'iPlusERP.controller.SA.WSA500.WSA501_WIN02_CT',
		'iPlusERP.store.SA.WSA500.WSA501_WIN02_ST'
	],
	controller: 'WSA501_WIN02_CT',
	viewModel: {
		type: 'WSA501_WIN02_ST'
	},
	items: [
		{
			xtype: 'gridpanel',
			itemId: 'grid_Customer',
			minWidth: 750,
			flex: 1,
			bind: {
				store: '{gridStore_Customer}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true
			},
			listeners: {
				itemdblclick: 'onitemdblclick'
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
							width: 300,
							enableKeyEvents: true,
							readOnly: true,
							triggers: {
								clear: {
									cls: 'x-form-clear-trigger',
									handler: 'onClearTriggerClick',
									hidden: true
								}
							},
							listeners: {
								render: function (field) {
									this.searchField = field;
								}
							}
						},
						{
							xtype: 'combobox',
							margin: '0 5 0 0',
							itemId: 'cboBUSINESS_KIND1',
							name: 'BUSINESS_KIND1',
							fieldLabel: '거래처 대분류',
							labelAlign: 'right',
							labelSeparator: ' ',
							queryMode: 'local',
							displayField: 'KIND_NAME1',
							valueField: 'KIND_CODE1',
							value: '001',
							bind: {
								store: '{cboStore_BUSINESS_KIND1}'
							},
							editable: false,
							//                        	allowBlank: false,
							triggers: {
								clear: {
									cls: 'x-form-clear-trigger',
									hideOnReadOnly: false,
									handler: 'onClearTriggerClick'
								}
							}
						},
					]
				}
			],
			columns: [
				{
					xtype: 'rownumberer',
					width: 50,
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'checkcolumn',
					text: '선택',
					align: 'center',
					menuDisabled: true,
					hidden: true,
					width: 50,
					dataIndex: 'SELECT'
				},
				{
					text: '거래처코드',
					width: 90,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'CUSTOMER_CODE',
					renderer: 'onRenderer'
				},
				{
					text: '거래처명',
					width: 250,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'CUSTOMER_NAME',
					renderer: 'onRenderer'
				},
				{
					text: '거래처약어',
					width: 200,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'CUST_NAME_ABBR',
					renderer: 'onRenderer'
				},
				{
					text: '사업자번호',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'BUSINESS_NO',
					renderer: 'onRenderer'
				},
				{
					text: '대표자명',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'PRESIDENT_NAME',
					renderer: 'onRenderer'
				}
			]
		},
		{
			itemId: 'panel_BtnAll',
			width: 50,
			layout: { type: 'vbox', align: 'center', pack: 'center' },
			style: 'border:1px solid #eee',
			hidden: true,
			items: [
				{
					xtype: 'button',
					itemId: 'btn_Right',
					iconCls: 'fa fa-angle-right',
				},
				{
					xtype: 'button',
					itemId: 'btn_DoubleRight',
					margin: '5 0 20 0',
					iconCls: 'fa fa-angle-double-right',
				},
				{
					xtype: 'button',
					itemId: 'btn_Left',
					margin: '5 0 0 0',
					iconCls: 'fa fa-angle-left',
				},
				{
					xtype: 'button',
					itemId: 'btn_DoubleLeft',
					margin: '5 0 0 0',
					iconCls: 'fa fa-angle-double-left',
				}
			]
		},
		{
			xtype: 'grid',
			title: '선택한 거래처목록',
			itemId: 'grid_SelectCustomer',
			flex: 1,
			bind: {
				store: '{gridStore_SelectCustomer}'
			},
			hidden: true,
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: false
			},
			listeners: {
				itemdblclick: 'onitemdblclick'
			},
			tools: [
				{
					xtype: 'button',
					itemId: 'btn_Apply',
					text: '적용',
					ui: 'btnCls_other11'
				}
			],
			columns: [
				{
					xtype: 'checkcolumn',
					text: '선택',
					align: 'center',
					sortable: false,
					menuDisabled: true,
					width: 50,
					dataIndex: 'DELETE'
				},
				{
					text: '검색명칭',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'SEARCH_ITEM_NAME',
					renderer: 'onRenderer'
				}
			]
		}
	]
});
