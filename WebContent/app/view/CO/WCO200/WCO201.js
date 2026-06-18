Ext.define('iPlusERP.view.CO.WCO200.WCO201', {
	extend: 'Ext.Panel',
	xtype: 'WCO201',
	title: '거래처분류등록',

	controller: 'WCO201',

	viewModel: {
		type: 'WCO201'
	},

	layout: {
		type: 'vbox',
		align: 'stretch'
	},

	dockedItems: [
		{
			xtype: 'commonToolbar2',
		},
		{
			xtype: 'toolbar',
			dock: 'top',
			items: [
				{
					xtype: 'fieldset',
					title: replaceLocale('상세검색'),
					flex: 1,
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
									xtype: 'combobox',
									itemId: 'cboSearchGbn',
									fieldLabel: replaceLocale('사용여부'),
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_gbn}'
									},
									value: 'A',
									editable: false
								}
							]
						}
					]
				}
			]
		}
	],

	items: [
		{
			xtype: 'panel',
			flex: 1,
			layout: {
				type: 'hbox',
				align: 'stretch'
			},
			items: [
				{
					xtype: 'gridpanel',
					itemId: 'grid_01',
					flex: 1,
					bind: {
						store: '{store_01}'
					},
					stateId: 'WCO201_grid01',
					// viewConfig: {
					// 	enableTextSelection: true,
					// 	emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
					// 	//        				getRowClass: function (record) {
					// 	//        					return (record.get('DELETE_FLAG') == '0') ? '' : 'boldText3';
					// 	//        				}
					// },
					plugins: [
						{
							ptype: 'cellediting',
							clicksToEdit: 1
						},
						{
							ptype: 'gridexporter'
						}
					],
					dockedItems: [
						{
							xtype: 'toolbar',
							dock: 'top',
							items: [
								//                                {
								//                                    xtype: 'button',
								//                                    name : 'btnAdd01',
								//                                    text: '행추가',
								//                                    ui: 'btnCls_other2'
								//                                },
								//                                {
								//                                    xtype: 'button',
								//                                    name : 'btnDelete01',
								//                                    text: '행삭제',
								//                                    ui: 'btnCls_other2'
								//                                }
								{
									xtype: 'addButton',
									text: replaceLocale('대분류 추가'),
									ui: 'btnCls_other2'
								},
								{
									xtype: 'deleteButton',
									text: replaceLocale('삭제'),
									ui: 'btnCls_other2'
								}
							]
						}
					],
					columns: [
						{
							xtype: 'rownumberer'
						},
						{
							xtype: 'checkcolumn',
							text: replaceLocale('삭제'),
							dataIndex: 'DELETE',
							listeners: {
								beforecheckchange: function (column, rowIndex, checked, record) {
									var grid = column.up('grid');
									var store = grid.getStore();
									if (!record.get('IUD')) {
										store.remove(record);
									}
								}
							}
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'KIND_NAME1',
							text: replaceLocale('대분류명'),
							editor: {
								xtype: 'textfield',
								selectOnFocus: true
							}
						},
						{
							xtype: 'actioncolumn',
							text: '상세',
							width: 50,
							items: [
								{
									iconCls: 'x-fas fa-search',
									handler: 'onSelectCode'
								}
							]
						},
					]
				},
				{
					xtype: 'splitter',
					style: 'background-color:#B9B9B9;',
					margin: '0 5',
					width: 5,
					collapseOnDblClick: false
				},
				{
					xtype: 'gridpanel',
					itemId: 'grid_02',
					flex: 1,
					bind: {
						store: '{store_02}'
					},
					stateId: 'WCO201_grid02',
					plugins: [
						{
							ptype: 'cellediting',
							clicksToEdit: 1
						},
						{
							ptype: 'gridexporter'
						}
					],
					dockedItems: [
						{
							xtype: 'toolbar',
							dock: 'top',
							items: [
								{
									xtype: 'addButton',
									text: replaceLocale('소분류 추가'),
									ui: 'btnCls_other2'
								},
								{
									xtype: 'deleteButton',
									text: replaceLocale('삭제'),
									ui: 'btnCls_other2'
								}
							]
						}
					],
					columns: [
						{
							xtype: 'rownumberer'
						},
						{
							xtype: 'checkcolumn',
							text: replaceLocale('삭제'),
							dataIndex: 'DELETE',
							listeners: {
								beforecheckchange: function (column, rowIndex, checked, record) {
									var grid = column.up('grid');
									var store = grid.getStore();
									if (!record.get('IUD')) {
										store.remove(record);
									}
								}
							}
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'KIND_NAME2',
							text: replaceLocale('소분류명'),
							editor: {
								xtype: 'textfield',
								selectOnFocus: true
							}
						},
					]
				}
			]
		},
		{

			xtype: 'gridpanel',
			itemId: 'grid_03',
			flex: 1,
			bind: {
				store: '{store_03}'
			},
			stateId: 'WCO201_grid03',
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'KIND_NAME1',
					width: 200,
					text: replaceLocale('대분류명')
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'KIND_NAME2',
					width: 200,
					text: replaceLocale('소분류명')
				},
			]

		}
	]
});
