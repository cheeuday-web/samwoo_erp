Ext.define('iPlusERP.view.HR.WHR300.WHR313_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR313_VW',
	requires: [
		'iPlusERP.controller.HR.WHR300.WHR313_CT',
		'iPlusERP.store.HR.WHR300.WHR313_ST'
	],
	controller: 'WHR313_CT',

	viewModel: {
		type: 'WHR313_ST'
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
				align: 'stretch',
			},
			defaults: {
				anchor: '100%',
				flex: 1,
				fieldDefaults: {
					labelSeparator: '',
				},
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
								margin: '0 5 0 0',
							},
							items: [
								{
									xtype: 'combo',
									reference: 'combo_01',
									itemId: 'cbo_Factory',
									fieldLabel: replaceLocale('회사명'),
									editable: false,
									queryMode: 'local',
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
									bind: {
										store: '{storeCombo_01}'
									}
								}
							],
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0',
							},
							items: [
								{
									xtype: 'combo',
									reference: 'combo_04',
									itemId: 'combo_04',
									fieldLabel: replaceLocale('근무조'),
									editable: false,
									queryMode: 'local',
									displayField: 'WG_NAME',
									valueField: 'WG_CODE',
									bind: {
										store: '{storeCombo_04}'
									},
									triggers: {
										clear: {
											cls: 'x-form-clear-trigger',
											hidden: true,
											handler: function () {
												this.setValue(null);
											}
										}
									}
								}
							],
						},
					],
				},
				{
					xtype: 'fieldcontainer',
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0',
							},
							items: [
								{
									xtype: 'fieldcontainer',
									layout: 'hbox',
									defaults: {
										flex: 1,
										margin: '0 5 0 0',
									},
									items: [
										{
											xtype: 'combo',
											reference: 'combo_02',
											itemId: 'combo_02',
											fieldLabel: replaceLocale('급여지급군'),
											editable: false,
											queryMode: 'local',
											displayField: 'CODE_NAME',
											valueField: 'CODE_ID',
											bind: {
												store: '{storeCombo_03}'
											},
											triggers: {
												clear: {
													cls: 'x-form-clear-trigger',
													hidden: true,
													handler: function () {
														this.setValue(null);
													}
												}
											}
										}
									],
								},
							],
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0',
							},
							items: [
								{
									xtype: 'fieldcontainer',
									layout: 'hbox',
									defaults: {
										flex: 1,
										margin: '0 5 0 0',
									},
									items: [
										{
											xtype: 'textfield',
											itemId: 'columns_tf01',
											reference: 'columns_tf01',
											fieldLabel: replaceLocale('부서'),
											inputType: 'search',
											checkChangeBuffer: 300,
											enableKeyEvents: true,
											triggers: {
												search: {
													cls: 'x-form-search-trigger',
													hideOnReadOnly: false,
													handler: 'onOpenWindow'
												}
											}
										},
										{
											xtype: 'textfield',
											itemId: 'WHR313_VW_Dept_Code',
											name: 'DEPT_CODE',
											hidden: true
										},
										// {
										// 	xtype: 'textfield',
										// 	reference: 'columns_tf01',
										// 	itemId: 'columns_tf01',
										// 	fieldLabel: '부서',
										// 	editable: false,
										// 	triggers: {
										// 		search: {
										// 			cls: 'x-form-search-trigger',
										// 			handler: 'onOpenWindow'
										// 		}
										// 	}
										// }
									],
								},
							],
						},
					],
				},
				{
					xtype: 'fieldcontainer',
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0',
							},
							items: [
								{
									xtype: 'combo',
									reference: 'combo_03',
									itemId: 'combo_03',
									fieldLabel: replaceLocale('급여형태'),
									editable: false,
									queryMode: 'local',
									displayField: 'PAY_TYPE_NAME',
									valueField: 'PAY_TYPE_CODE',
									bind: {
										store: '{storeCombo_02}'
									},
									triggers: {
										clear: {
											cls: 'x-form-clear-trigger',
											hidden: true,
											handler: function () {
												this.setValue(null);
											}
										}
									}
								}
							],
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0',
							},
							items: [
								{
									xtype: 'textfield',
									reference: 'columns_tf02',
									itemId: 'columns_tf02',
									fieldLabel: replaceLocale('사원'),
									inputType: 'search',
									checkChangeBuffer: 300,
									enableKeyEvents: true,
								}
							],
						},
					],
				},
			],
		},
	],
	items: [
		{
			xtype: 'grid',
			itemId: 'grid',
			reference: 'grid',
			title: replaceLocale('사원별 근무조설정'),
			scrollable: true,
			selModel: 'cellmodel',
			margin: '0 5 10 5',
			bind: {
				store: '{store_01}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: false
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1,
				}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					text: replaceLocale('부서명'),
					width: 120,
					dataIndex: 'DEPARTMENT_NAME'
				},
				{
					text: replaceLocale('사원번호'),
					width: gColdWidth_EmpNo,
					dataIndex: 'EMPLOYEE_NO'
				},
				{
					text: replaceLocale('직위'),
					width: 120,
					dataIndex: 'LEVEL_NAME'
				},
				{
					text: replaceLocale('사원성명'),
					width: gColdWidth_BaseNmHR,
					dataIndex: 'BASE_NAME'
				},
				{
					text: replaceLocale('근무조'),
					width: 100,
					dataIndex: 'WG_CODE',
					editor: {
						xtype: 'combo',
						queryMode: 'local',
						displayField: 'WG_NAME',
						valueField: 'WG_CODE',
						editable: false,
						bind: {
							store: '{storeCombo_04}'
						}
					},
					renderer: 'onRenderer_storeCombo_04'
				}
			]
		}
	]
});