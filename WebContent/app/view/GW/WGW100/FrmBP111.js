Ext.define('iPlusERP.view.GW.WGW100.FrmBP111', {
	extend: 'Ext.panel.Panel',
	xtype: 'FrmBP111',

	controller: 'FrmBP111',
	viewModel: {
		type: 'FrmBP111'
	},

	layout: {
		type: 'vbox',
		align: 'stretch'
	},

	dockedItems: [
		{
			xtype: 'toolbar',
			docked: 'top',
			items: [
				{
					xtype: 'component',
					itemId: 'cp_Depth'
				},
				'->',
				{
					xtype: 'button',
					itemId: 'onView',
					text: replaceLocale('조회'),
					iconCls: 'fas fa-search',
					ui: 'default-small',
					margin: '0 5 0 0',
					listeners: {
						click: 'onView'
					}
				},
				{
					xtype: 'closeButton'
				}
			]
		}
	],

	items: [
		{
			flex: 1,
			layout: {
				type: 'border',
				align: 'stretch'
			},
			items: [
				{
					xtype: 'treepanel',
					title: '즐겨찾기',
					region: 'west',
					width: 360,
					split: true,
					checkPropagation: 'both',
					useArrows: true,
					cls: 'treeClsDept',
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: true,
						enableTextSelection: false,
						toggleOnDblClick: false,
						loadMask: false,
						plugins: {
							treeviewdragdrop: {
								containerScroll: true
							}
						}
					},
					plugins: [{
						ptype: 'cellediting',
						clicksToEdit: 2,
						listeners: {
							beforeedit: 'onbeforeedit',
							edit: 'onedit'
						}
					}],
					tbar: [
						'->',
						{
							xtype: 'button',
							reference: 'btn_01',
							ui: 'btnCls_other2',
							text: '즐겨찾기 추가',
							margin: '0 5 0 0',
							handler: 'onAdd'
						},
						{
							xtype: 'button',
							text: '삭제',
							ui: 'btnCls_other2',
							handler: 'onDelete'
						}
					],
					columns: [
						{
							xtype: 'treecolumn',
							text: '즐겨찾기 멤버',
							flex: 1,
							dataIndex: 'RELATION_NAME',
							editor: {
								xtype: 'textfield',
								selectOnFocus: true
							}
						}
					]
				},
				{
					xtype: 'calendar',
					title: replaceLocale('일정보기'),
					reference: 'calendar',
					flex: 1,
					region: 'center',
					firstDayOfWeek: 0,  // starts the view on Monday
					timezoneOffset: -540,
					bind: {
						value: '{value}',
						store: '{calStore}'
					},
					defaultView: 'month',
					sideBar: {
						header: false
					},
					createButton: {
						text: replaceLocale('일정추가'),
						ui: 'btnCls_other2'
					},
					todayButton: {
						text: replaceLocale('오늘')
					},
					tools: [
						{
							xtype: 'button',
							text: '목록으로 보기',
							ui: 'btnCls_other2',
							listeners: {
								click: 'onAllCalReg'
							}
						}
					],
					views: {
						month: {
							label: replaceLocale('월간'),
							addForm: { xtype: 'CalendarCustomForm' },
							editForm: { xtype: 'CalendarCustomForm', dropButtonFlag: true },
							listeners: {
								beforeeventadd: 'onbeforeeventadd',
								beforeeventdragstart: 'onbeforeeventdragstart',
								beforeeventedit: 'onbeforeeventedit',
								eventadd: 'onCalReload',
								evenedit: 'onCalReload'
							}
						},
						week: {
							label: replaceLocale('주간'),
							addForm: { xtype: 'CalendarCustomForm' },
							editForm: { xtype: 'CalendarCustomForm', dropButtonFlag: true },
							listeners: {
								beforeeventadd: 'onbeforeeventadd',
								beforeeventdragstart: 'onbeforeeventdragstart',
								beforeeventedit: 'onbeforeeventedit',
								eventadd: 'onCalReload',
								evenedit: 'onCalReload'
							}
						},
						day: {
							label: replaceLocale('일간'),
							addForm: { xtype: 'CalendarCustomForm' },
							editForm: { xtype: 'CalendarCustomForm', dropButtonFlag: true },
							listeners: {
								beforeeventadd: 'onbeforeeventadd',
								beforeeventdragstart: 'onbeforeeventdragstart',
								beforeeventedit: 'onbeforeeventedit',
								eventadd: 'onCalReload',
								evenedit: 'onCalReload'
							}
						}
					}
				}
			]
		}
	]
});