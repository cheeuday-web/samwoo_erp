Ext.define('iPlusERP.view.HR.WHR300.WHR311_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR311_VW',
	requires: [
		'iPlusERP.controller.HR.WHR300.WHR311_CT',
		'iPlusERP.store.HR.WHR300.WHR311_ST'
	],
	controller: 'WHR311_CT',

	viewModel: {
		type: 'WHR311_VM'
	},

	layout: 'fit',

	dockedItems: [
		{
			xtype: 'commonToolbar2',
		},
	],

	tbar: [
		{
			xtype: 'fieldset',
			width: '100%',
			title: replaceLocale('상세검색'),
			collapsible: true,
			layout: {
				type: 'hbox',
				align: 'stretch'
			},
			defaults: {
				anchor: '100%',
				flex: 1,
				fieldDefaults: {
					labelSeparator: ''
				}
			},
			items: [
				{
					xtype: 'fieldcontainer',
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0'
							},
							items: [
								{
									xtype: 'combobox',
									reference: 'combo',
									itemId: 'combo',
									fieldLabel: replaceLocale('회사명'),
									queryMode: 'local',
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
									bind: {
										store: '{storeCombo_01}'
									}
								}
							]
						}
					]
				},
			]
		}
	],

	items: [
		{
			xtype: 'grid',
			itemId: 'grid',
			title: '근무조설정',
			bind: {
				store: '{store_01}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				overItemCls: 'row-over-color-none',
				plugins: {
					gridviewdragdrop: {
						containerScroll: true
					}
				}
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				}
			],

			columns: [
				{
					xtype: 'rownumberer',
				},
				{
					text: replaceLocale('근무조코드'),
					width: 100,
					style: 'text-align:center;',
					align: 'center',
					menuDisabled: true,
					dataIndex: 'WG_CODE'
				},
				{
					style: 'text-align:center;',
					width: 150,
					text: replaceLocale('근무조명'),
					dataIndex: 'WG_NAME',
					menuDisabled: true,
					editor: {
						xtype: 'textfield',
					}
				},
				{
					text: replaceLocale('기본출근시간'),
					style: 'text-align:center;',
					width: 100,
					align: 'center',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'DEF_FROM_TIME',
					renderer: 'onrenderer_HHMM',
					editor: {
						xtype: 'combo',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE_SEQ',
						editable: false,
						allowBlank: false,
						bind: {
							store: '{storeCombo_HHMM}'
						}
					}
				},
				{
					text: replaceLocale('기본퇴근시간'),
					editable: true,
					menuDisabled: true,
					style: 'text-align:center;',
					width: 100,
					align: 'center',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'DEF_TO_TIME',
					renderer: 'onrenderer_HHMM',
					editor: {
						xtype: 'combo',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE_SEQ',
						editable: false,
						allowBlank: false,
						bind: {
							store: '{storeCombo_HHMM}'
						}
					}
				},
				{
					text: replaceLocale('근무속성'),
					editable: true,
					menuDisabled: true,
					style: 'text-align:center;',
					width: 80,
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'WG_PROPERTY',
					renderer: 'onrenderer_GIJUN',
					editor: {
						xtype: 'combo',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE',
						editable: false,
						allowBlank: false,
						bind: {
							store: '{storeCombo_GIJUN}'
						}
					}
				},
				{
					style: 'text-align:center;',
					width: 300,
					text: replaceLocale('비고'),
					dataIndex: 'WG_BIGO',
					menuDisabled: true,
					editor: {
						xtype: 'textfield'
					}
				}
			],
		}
	]

});