Ext.define('iPlusERP.view.CO.WCO200.WCO207', {
    extend: 'Ext.Panel',
    xtype: 'WCO207',
	title: '성남공임단가관리',
	
//	controller: 'WCO207',
	
    // viewModel: {
	// 	type: 'WCO207'
	// },
	
	layout: 'fit',

	dockedItems: [
		{
			xtype: 'toolbar',
			docked: 'top',
			items: [
				{
					xtype: 'depthComponent'
				},
				'->',
				{
					xtype: 'button',
					text: replaceLocale('조회'),
					iconCls: 'x-fas fa-search',
					ui: 'default-small'
				},
				{
					xtype: 'button',
					text: replaceLocale('추가'),
					iconCls: 'x-fas fa-plus',
					ui: 'default-small'
				},
				{
					xtype: 'button',
					text: replaceLocale('저장'),
					iconCls: 'x-fas fa-save',
					ui: 'default-small'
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
									fieldLabel: '레벨코드',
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
											fieldLabel: '레벨코드',
											triggers: {
												search: {
													cls: 'x-form-search-trigger',
													handler: function() {
														// console.log('bar trigger clicked');
													}
												}
											}
										},
									]
								
								},
							]
						},
						{
							xtype: 'fieldcontainer',
							items: [
								{
									xtype: 'fieldcontainer',
									fieldLabel: '레벨명',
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
											fieldLabel: '레벨명',
										},
									]
								},
							]
						}
					]
				}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
				{	
					text: '레벨코드',
				},
				{
					text: '레벨명',
				},
				{
					text: '사용',
					width: 50,
				},
				{
					text: 'KRW',
				},
				{
					text: 'USD'
				},
				{
					text: 'EUR'
				},
				{
					text: 'NOTE(비고)',
					width: 300,
				},
			]
		}
	]
});
