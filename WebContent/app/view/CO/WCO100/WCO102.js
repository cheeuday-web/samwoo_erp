Ext.define('iPlusERP.view.CO.WCO100.WCO102', {
	extend: 'Ext.panel.Panel',
	xtype: 'WCO102',
	title: '구매조직 관리',
	controller: 'WCO102',
	viewModel: {
		type: 'WCO102',
		data: {
			MODULE_ID: 'A0000', // 프로그램 모듈 최상부모코드
			FORM_ID: 'WCO102'	// 프로그램 화면명
		}
	},


	layout: {
		type: 'vbox',
		align: 'stretch'
	},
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
					itemId: 'onNew',
					text: replaceLocale('신규'),
					iconCls: 'x-fas fa-plus',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onNew'
					}
				},
				{
					xtype: 'button',
					itemId: 'onView',
					text: replaceLocale('조회'),
					iconCls: 'x-fas fa-search',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onView'
					}
				},
				{
					xtype: 'button',
					itemId: 'onReg',
					text: replaceLocale('저장'),
					iconCls: 'x-fas fa-save',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onReg'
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
			xtype: 'grid',
			itemId: 'grid_Main',
			flex: 1,
			bind: {
				store: '{store_Grid_Main}'
			},
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					text: replaceLocale('구매조직코드'),
					dataIndex: 'ORG_CD',
					align: 'center'
				},
				{
					text: replaceLocale('구매조직'),
					dataIndex: 'ORG_NM',
					width: 200
				},
				{
					text: replaceLocale('플랜트'),
					align: 'center',
					width: 60,
					dataIndex: 'PLANT'
				},
				{
					text: replaceLocale('플랜트명'),
					width: 200,
					dataIndex: 'PLANT_NM'
				}
			]
		},
		{
			xtype: 'grid',
			title: '상세내역',
			itemId: 'grid_Detail',
			flex: 1,
			bind: {
				store: '{store_Grid_Detail}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				overItemCls: 'row-over-color-none'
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
			tools: [
				{
					xtype: 'button',
					text: '추가',
					listeners: {
						click: 'onAddItem'
					}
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
						checkchange: function (checkcolumn, rowIndex, checked, eOpts) {
							const grid = checkcolumn.up('grid');
							const store = grid.getStore();
							const record = store.getAt(rowIndex);

							if (record.crudState == "C") {
								store.remove(record);
							}
						}
					}
				},
				{
					text: replaceLocale('구매조직코드'),
					dataIndex: 'ORG_CD',
					align: 'center'
				},
				{
					text: replaceLocale('플랜트'),
					align: 'center',
					width: 60,
					dataIndex: 'PLANT'
				},
				{
					text: replaceLocale('납품장소코드'),
					dataIndex: 'DELY_LOCATION_CD',
					align: 'center',
					editor: null
				},
				{
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> ' + replaceLocale('납품장소'),
					dataIndex: 'DELY_LOCATION_NM',
					cls: 'editColumnCls',
					width: 250,
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('납품서상호명'),
					dataIndex: 'NAME',
					cls: 'editColumnCls',
					width: 200,
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('납품서사업자등록번호'),
					dataIndex: 'BUS_NO',
					cls: 'editColumnCls',
					width: 160,
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('대표자'),
					dataIndex: 'REP_NM',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('납품서주소'),
					dataIndex: 'ADDRESS',
					cls: 'editColumnCls',
					width: 200,
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('업태'),
					dataIndex: 'BOS',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('업종'),
					dataIndex: 'TOB',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('TEL'),
					dataIndex: 'TEL',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('팩스'),
					dataIndex: 'FAX',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('비고'),
					dataIndex: 'REM',
					cls: 'editColumnCls',
					width: 200,
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				}
			]
		}
	]
});