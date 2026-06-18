Ext.define('iPlusERP.view.CO.WCO300.FrmST108', {
	extend: 'Ext.panel.Panel',
	xtype: 'FrmST108',
	title: '그룹별 인원설정',

	controller: 'FrmST108_CT',
	viewModel: 'FrmST108_ST',

	layout: {
		type: 'hbox',
		align: 'stretch'
	},

	dockedItems: [
		{
			xtype: 'commonToolbar2'
		}
	],

	items: [
		{
			xtype: 'grid',
			itemId: 'grid_Group',
			region: 'west',
			width: 300,
			bind: {
				store: '{store_01}'
			},
			tbar: [
				{
					xtype: 'textfield',
					itemId: 'searchField',
					emptyText: replaceLocale('그룹명 검색'),
					inputType: 'search',
					checkChangeBuffer: 300,
					listeners: {
						change: 'onChange'
					}
				}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					text: replaceLocale('그룹명'),
					width: 250,
					dataIndex: 'GROUP_NAME',
					renderer: 'onRenderer'
				},
				{
					text: replaceLocale('설명'),
					width: 500,
					dataIndex: 'GROUP_ETC'
				}
			]
		},
		{
			layout: { type: 'vbox', align: 'center', pack: 'center' },
			style: 'border-right:1px solid #eee;',
			bodyPadding: '200 5',
			items: [
				{
					xtype: 'component',
					html: '<i class="fa fa-angle-double-right fa-3x" aria-hidden="true"></i>',
					cls: 'cpArrowCls'
				}
			]
		},
		{
			xtype: 'grid',
			itemId: 'grid_GroupInUser',
			title: replaceLocale('그룹별 인원목록'),
			// ui: 'light',
			// region: 'center',
			flex: 1,
			bind: {
				store: '{store_02}'
			},
			tools: [
				{
					xtype: 'button',
					itemId: 'btn_AddUsers',
					text: replaceLocale('사용자 추가'),
					ui: 'default-small',
					iconCls: 'x-fas fa-plus',
					handler: 'onBtn_AddUser'
				}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
				// {
				// 	text: '사진',
				// 	style: 'text-align:center;',
				// 	align: 'center',
				// 	width: 100,
				// 	menuDisabled: true,
				// 	sortable: false,
				// 	dataIndex: 'EMP_IMAGE',
				// 	renderer: function(value, meta, rec) {
				// 		var imageGubun = rec.get('EMP_IMAGE_GUBUN');
				// 		var empNo = rec.get('EMPLOYEE_NO').trim();

				// 		var date = new Date();
				// 		var dateMsec = date.getTime();

				// 		value = '<img class="setUserImage" src="'+ Ext.manifest.ftpUrl + empNo + '?' + dateMsec + '" width="60" height="60" onError=this.src="resources/images/user.png" />';
				// 		return value;
				// 	}
				// },
				{
					text: replaceLocale('회사코드'),
					align: 'center',
					dataIndex: 'VD_NO'
				},
				{
					text: replaceLocale('플랜트'),
					dataIndex: 'VD_NM_LOC',
					align: 'center',
				},
				{
					text: replaceLocale('사용자ID'),
					dataIndex: 'EMPLOYEE_NO',
					align: 'center',
					width: 150
				},
				{
					text: replaceLocale('사용자명'),
					dataIndex: 'BASE_NAME',
					align: 'center',
					width: 150
				},
				{
					xtype: 'actioncolumn',
					text: replaceLocale('삭제'),
					align: 'center',
					items: [
						{
							iconCls: 'x-fas fa-minus-square',
							handler: 'onUserRemove'
						}
					]
				}
			]
		}
	]
});