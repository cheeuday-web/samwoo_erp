Ext.define('iPlusERP.view.CO.WCO200.WCO203', {
	extend: 'Ext.Panel',
	xtype: 'WCO203',
	title: '거래처현황',

	controller: 'WCO203',

	viewModel: {
		type: 'WCO203',
		data: {
			MODULE_ID: 'B0000',
			FORM_ID: 'WCO203'
		}
	},

	layout: 'fit',

	dockedItems: [
		{
			xtype: 'toolbar',
			docked: 'top',
			listeners: {
				boxready: 'onBoxReady_ToolBar'
			},
			items: [
				{
					xtype: 'depthComponent'
				},
				'->',
				{
					xtype: 'button',
					itemId: 'onView',
					text: replaceLocale('조회'),
					iconCls: 'x-fas fa-search',
					hidden: true,
					ui: 'default-small',
					listeners: {
						click: 'onView'
					}
				},
				{
					xtype: 'closeButton',
				}
			]
		}
	],

	items: [
		{
			xtype: 'grid',
			itemId: 'gridCustomer',
			bind: {
				store: '{gridStore_MetaList}'
			},
			stateId: 'WCO203_gridCustomer_V1' + window.sessionStorage.getItem('loginFlagUser'),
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
						},
					},
					items: [
						{
							xtype: 'fieldcontainer',
							items: [
								{
									xtype: 'fieldcontainer',
									fieldLabel: replaceLocale('통합검색'),
									combineErrors: true,
									msgTarget: 'side',
									layout: 'hbox',
									defaults: {
										flex: 1,
										hideLabel: true,
										margin: '0 5 0 0'
									},
									items: [
										{
											xtype: 'textfield',
											itemId: 'searchField',
											fieldLabel: replaceLocale('통합검색'),
											emptyText: replaceLocale('메타코드, 부품코드, 부품명 검색'),
											inputType: 'search',
											checkChangeBuffer: 300,
											width: 300,
											enableKeyEvents: true,
											listeners: {
												keyup: 'onKeyUp_Search'
											}
										}
									]
								},
							]
						},
					]
				}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					text: replaceLocale('메타코드'),
					align: 'center',
					dataIndex: 'META_CD'
				},
				{
					text: replaceLocale('부품코드'),
					align: 'center',
					dataIndex: 'ITEM_CD'
				},
				{
					text: replaceLocale('부품명'),
					width: 200,
					dataIndex: 'ITEM_NM'
				},
				{
					text: replaceLocale('중량단위'),
					align: 'center',
					dataIndex: 'WGT_UNIT'
				},
				{
					xtype: 'numbercolumn',
					text: replaceLocale('중량'),
					dataIndex: 'GROS_WGT'
				}
			]
		}
	]
});
