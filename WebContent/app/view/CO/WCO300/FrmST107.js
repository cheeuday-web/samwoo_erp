Ext.define('iPlusERP.view.CO.WCO300.FrmST107', {
	extend: 'Ext.panel.Panel',
	xtype: 'FrmST107',
	title: '권한그룹 생성',

	controller: 'FrmST107_CT',

	viewModel: {
		type: 'FrmST107_ST',
		data: {
			MODULE_ID: 'A0000',
			FORM_ID: 'FrmST107'
		}
	},

	layout: 'fit',

	dockedItems: [
		{
			xtype: 'commonToolbar2'
		}
	],

	items: [
		{
			xtype: 'grid',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
			viewConfig: {
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				stripeRows: false,
				enableTextSelection: false,
				plugins: [
					{
						ptype: 'gridviewdragdrop',
						containerScroll: true
					}
				]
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
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					text: '<font color="#FF006C">*</font>' + replaceLocale('그룹코드'),
					dataIndex: 'GROUP_CODE',
					cls: 'editColumnCls',
					align: 'center',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: '<font color="#FF006C">*</font>' + replaceLocale('그룹명'),
					width: 250,
					dataIndex: 'GROUP_NAME',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('설명'),
					width: 500,
					dataIndex: 'GROUP_ETC',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('등록자'),
					align: 'center',
					dataIndex: 'GROUP_CREATE_REGMAN_NAME',
					editor: null
				},
				{
					text: replaceLocale('등록일시'),
					align: 'center',
					dataIndex: 'GROUP_CREATE_DATE',
					editor: null,
					renderer: function (value) {
						return value.substring(0, 4) + '-' + value.substring(4, 6) + '-' + value.substring(6, 8);
					}
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('삭제'),
					//					headerCheckbox: true,
					dataIndex: 'DELETE',
					renderer: function (value, meta, record) {
						if (record.get('GUBUN') == '1') {
							meta.tdCls = 'x-item-disabled';
						}
						return new Ext.grid.column.Check().renderer(value);
					}
				}
			]
		}
	]
});