/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>개인별월별근태현황
 * 파  일  명 : WHR309_VW.js
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.02.23
 * 설      명 : 개인별월별근태현황 view
 ***************************************************************************/
var me = this;
var today = new Date();
var mm = (today.getMonth() + 1).toString();
var yyyy = (today.getFullYear()).toString();
mm = (mm[1] ? mm : '0' + mm[0]);

Ext.define('iPlusERP.view.HR.WHR300.WHR309_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR309_VW',
	requires: [
		'iPlusERP.controller.HR.WHR300.WHR309_CT',
		'iPlusERP.store.HR.WHR300.WHR309_ST'
	],
	controller: 'WHR309_CT',

	viewModel: {
		type: 'WHR309_ST'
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
			title: replaceLocale('조회조건'),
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
							fieldLabel: '급여년월',
							labelWidth: 90,
							layout: 'hbox',
							defaults: {
								margin: '0 5 0 0'
							},
							items: [
								{
									xtype: 'button',
									itemId: 'WHR309_VW_Previous',
									width: 30,
									iconCls: 'x-fa fa-angle-left'
								},
								{
									xtype: 'textfield',
									itemId: 'WHR309_VW_yymm',
									name: 'searchField',
									width: 99,
									value: yyyy + '-' + mm,
									fieldStyle: 'text-align:center;'
								},
								{
									xtype: 'button',
									itemId: 'WHR309_VW_Next',
									width: 30,
									iconCls: 'x-fa fa-angle-right'
								}
							]
						},
					],
				},
			],
		},
	],
	items: [
		{
			xtype: 'grid',
			itemId: 'WHR309_VW_grid_01',
			reference: 'grid_01',
			title: '개인별 월별근태현황',
			margin: '0 5 10 5',
			scrollable: true,
			bind: {
				store: '{store_01}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			plugins: [
				{
					ptype: 'gridexporter',
				}
			],
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: false
			},
			columns: [
				{
					xtype: 'rownumberer',
					text: 'No'
				},
				{
					text: '부서명',
					sortable: true,
					menuDisabled: true,
					width: gColdWidth_DeptNm,
					dataIndex: 'DEPARTMENT_NAME',
					locked: true
				},
				{
					text: '사원번호',
					sortable: true,
					menuDisabled: true,
					width: gColdWidth_EmpNo,
					dataIndex: 'EMPLOYEE_NO',
					locked: true
				},
				{
					text: '직위',
					sortable: true,
					menuDisabled: true,
					width: gColdWidth_LevelNm,
					dataIndex: 'LEVEL_NAME',
					locked: true
				},
				{
					text: '사원성명',
					sortable: true,
					menuDisabled: true,
					width: gColdWidth_BaseNmHR,
					dataIndex: 'BASE_NAME',
					locked: true
				},
				{
					text: '근태적용일자',
					sortable: false,
					menuDisabled: true,
					locked: true,
					columns: [
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: false,
							editable: false,
							width: 100,
							dataIndex: 'MDU_FROM',
							text: 'From',
							renderer: function (value, meta) {
								if (typeof value === 'string') {
									var secDate = value  // 문자열 or  숫자 데이터
									var year = secDate.substr(0, 4);
									var month = secDate.substr(4, 2);
									var day = secDate.substr(6, 2);
									var date = new Date(year, month - 1, day);

									value = date;
								}
								return Ext.util.Format.date(value, 'Y-m-d');
							}
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: false,
							editable: false,
							width: 100,
							dataIndex: 'MDU_TO',
							text: 'To',
							renderer: function (value, meta) {
								if (typeof value === 'string') {
									var secDate = value  // 문자열 or  숫자 데이터
									var year = secDate.substr(0, 4);
									var month = secDate.substr(4, 2);
									var day = secDate.substr(6, 2);
									var date = new Date(year, month - 1, day);

									value = date;
								}
								return Ext.util.Format.date(value, 'Y-m-d');
							}
						}
					]
				}
			]
		}
	]
});