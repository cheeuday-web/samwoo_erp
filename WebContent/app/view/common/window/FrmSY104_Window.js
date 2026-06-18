Ext.define('iPlusERP.view.common.window.FrmSY104_Window', {
	extend: 'Ext.window.Window',
	xtype: 'FrmSY104_Window',
	title: '등록정보',
	width: 600,
	height: 700,

	scrollable: false,
	layout: 'fit',
	requires: [
		'iPlusERP.controller.common.window.FrmSY104_Window_CT',
		'iPlusERP.store.common.window.FrmSY104_Window_ST'
	],
	controller: 'FrmSY104_Window_CT',
	viewModel: {
		type: 'FrmSY104_Window_VM'
	},
	dockedItems: [
		{
			xtype: 'commonToolbar3'
		}
	],
	items: [
		{
			xtype: 'grid',
			flex: 1,
			bind: {
				store: '{store_02}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true
			},
			listeners: {
				// itemcontextmenu: 'onitemcontextmenu'
			},
			columns: [
				{
					xtype: 'rownumberer',
					text: 'No'
				},
				{
					text: '부서명',
					style: 'text-align:center;',
					align: 'left',
					flex: 1,
					menuDisabled: true,
					sortable: false,
					dataIndex: 'DEPARTMENT_NAME'
				},
				{
					text: '직위',
					style: 'text-align:center;',
					align: 'left',
					flex: 1,
					menuDisabled: true,
					sortable: false,
					dataIndex: 'LEVEL_NAME',
					renderer: function (value) {
						if (value.trim() == '') {
							value = '';
						}
						return value;
					}
				},
				{
					text: '사원번호',
					style: 'text-align:center;',
					align: 'center',
					flex: 1,
					menuDisabled: true,
					sortable: false,
					dataIndex: 'EMPLOYEE_NO'
				},
				{
					text: replaceLocale('이름'),
					style: 'text-align:center;',
					align: 'center',
					flex: 1,
					menuDisabled: true,
					sortable: false,
					dataIndex: 'BASE_NAME'
				},
				{
					xtype: 'actioncolumn',
					text: '삭제',
					width: 40,
					align: 'center',
					menuDisabled: true,
					sortable: false,
					items: [
						{
							iconCls: 'x-fas fa-minus-square-o',
							handler: 'onRemove_User'
						}
					]
				}
			],
			tbar: [
				{
					xtype: 'fieldset',
					title: '메뉴정보',
					collapsible: true,
					collapsed: false,
					flex: 1,
					padding: '0 5 5 5',
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							items: [
								{
									xtype: 'textfield',
									reference: 'field_01',
									fieldLabel: '시스템명',
									labelSeparator: '',
									labelAlign: 'right',
									labelWidth: 90,
									readOnly: true,
									readOnlyCls: 'fieldReadOnlyCls'
								}
							]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							items: [
								{
									xtype: 'textfield',
									reference: 'field_02',
									fieldLabel: '서브폴더',
									labelSeparator: '',
									labelAlign: 'right',
									labelWidth: 90,
									margin: '0 25 0 0',
									readOnly: true,
									readOnlyCls: 'fieldReadOnlyCls'
								},
								{
									xtype: 'textfield',
									reference: 'field_03',
									fieldLabel: '메뉴화면',
									labelSeparator: '',
									labelAlign: 'right',
									labelWidth: 90,
									readOnly: true,
									readOnlyCls: 'fieldReadOnlyCls'
								}
							]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							items: [
								{
									xtype: 'textfield',
									reference: 'field_04',
									fieldLabel: 'Form ID',
									labelSeparator: '',
									labelAlign: 'right',
									labelWidth: 90,
									margin: '0 70 0 0',
									readOnly: true,
									readOnlyCls: 'fieldReadOnlyCls'
								},
								{
									xtype: 'button',
									text: '사용자 추가',
									handler: 'onBtn_Add',
									ui: 'btnCls_other6',
									hidden: true
								}
							]
						}
					]
				}
			]
		}
	]
});