Ext.define('iPlusERP.view.CO.WCO200.WCO213', {
	extend: 'Ext.Panel',
	xtype: 'WCO213',
	title: '관리문서폴더',

	controller: 'WCO213',

	viewModel: {
		type: 'WCO213'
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
					title: replaceLocale(''),
					flex: 1,
					collapsible: false,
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
							xtype: 'displayfield',
							value: '<span style="color:blue;"><i class="fa fa-info-circle" aria-hidden="true"></i> 거래처 첨부문서 관리폴더 정책을 수립합니다.<br>EX) 매출처의 첨부문서관리폴더와 매입처의 첨부문서 관리폴더를 달리 설계할 수 있습니다.</span>',
							margin: '0 5 0 5',

						}
					]

				}

			]
		},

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
					viewConfig: {
						enableTextSelection: true,
						emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',

					},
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
									text: replaceLocale('관리유형 추가'),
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
							dataIndex: 'FOLDER_TYPE_NAME',
							text: replaceLocale('관리유형'),
							width: 200,
							editor: {
								xtype: 'textfield',
								selectOnFocus: true
							}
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
					stateId: 'WCO213_grid02',
					viewConfig: {
						enableTextSelection: true,
						emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',

					},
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
								//                                    name : 'btnAdd02',
								//                                    text: '행추가',
								//                                    ui: 'btnCls_other2'
								//                                },
								//                                {
								//                                    xtype: 'button',
								//                                    name : 'btnDelete02',
								//                                    text: '행삭제',
								//                                    ui: 'btnCls_other2'
								//                                }

								{
									xtype: 'addButton',
									text: replaceLocale('폴더명 추가'),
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
							dataIndex: 'FOLDER_NAME',
							text: replaceLocale('폴더명'),
							width: 200,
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
			stateId: 'WCO2013_grid03',
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',

			},
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'FOLDER_TYPE_NAME',
					width: 200,
					groupable: true,
					text: replaceLocale('관리유형')
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'FOLDER_NAME',
					width: 200,
					text: replaceLocale('폴더명')
				},
			]

		}
	]
});
