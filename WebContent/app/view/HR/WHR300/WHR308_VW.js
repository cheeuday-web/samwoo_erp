/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>월별근태현황
 * 파  일  명 : WHR308_VW.js
 * 작  성  자 : 안재홍
 * 작  성  일 : 2020.01.14
 * 수정이력 
 *    1. 2020.01.14
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 월별근태현황 view
 ***************************************************************************/
var me = this;
var today = new Date();
var mm = (today.getMonth() + 1).toString(); //January is 0!
var yyyy = (today.getFullYear()).toString();
mm = (mm[1] ? mm : '0' + mm[0]);

Ext.define('iPlusERP.view.HR.WHR300.WHR308_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR308_VW',
	requires: [
		'iPlusERP.controller.HR.WHR300.WHR308_CT',
		'iPlusERP.store.HR.WHR300.WHR308_ST'
	],
	controller: 'WHR308_CT',

	viewModel: {
		type: 'WHR308_ST'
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
									xtype: 'combobox',
									itemId: 'WHR308_VW_cboFactory',
									fieldLabel: replaceLocale('회사명'),
									editable: false,
									queryMode: 'local',
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
									bind: {
										store: '{cboStore_Factory}'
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
									xtype: 'combobox',
									itemId: 'WHR308_VW_cboJiGroup',
									reference: 'cboJiGroup',
									fieldLabel: replaceLocale('급여지급군'),
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCombo_JiGroup}'
									},
									editable: false
								}
							],
						}
					],
				},
				{
					xtype: 'fieldcontainer',
					items: [
						{
							xtype: 'fieldcontainer',
							fieldLabel: replaceLocale('급여년월'),
							labelWidth: 90,
							layout: 'hbox',
							defaults: {
								margin: '0 5 0 0'
							},
							items: [
								{
									xtype: 'button',
									itemId: 'WHR308_VW_Previous',
									width: 30,
									iconCls: 'x-fa fa-angle-left'
								},
								{
									xtype: 'textfield',
									itemId: 'WHR308_VW_yymm',
									name: 'searchField',
									width: 99,
									value: yyyy + '-' + mm,
									fieldStyle: 'text-align:center;'
								},
								{
									xtype: 'button',
									itemId: 'WHR308_VW_Next',
									width: 30,
									iconCls: 'x-fa fa-angle-right'
								}
							]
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
									xtype: 'combobox',
									itemId: 'WHR308_VW_cboPayType',
									reference: 'cboPayType',
									fieldLabel: replaceLocale('급여형태'),
									labelWidth: 90,
									queryMode: 'local',
									displayField: 'PAY_TYPE_NAME',
									valueField: 'PAY_TYPE_CODE',
									bind: {
										store: '{storeCombo_Pay_Type}'
									},
									editable: false
								}
							],
						}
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
									xtype: 'textfield',
									itemId: 'WHR308_VW_tfTotalSearch',
									fieldLabel: replaceLocale('통합검색'),
									inputType: 'search',
									checkChangeBuffer: 300,
									enableKeyEvents: true
								}
							],
						}
					],
				},
			],
		},
	],
	items: [
		{
			xtype: 'grid',
			itemId: 'WHR308_VW_grid_01',
			reference: 'grid_01',
			title: replaceLocale('월별근태현황'),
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
					xtype: 'rownumberer'
				},
				{
					text: replaceLocale('부서명'),
					sortable: true,
					menuDisabled: true,
					width: gColdWidth_DeptNm,
					dataIndex: 'DEPARTMENT_NAME',
					locked: true
				},
				{
					text: replaceLocale('사원번호'),
					sortable: true,
					menuDisabled: true,
					width: gColdWidth_EmpNo,
					dataIndex: 'EMPLOYEE_NO',
					locked: true
				},
				{
					text: replaceLocale('직위'),
					sortable: true,
					menuDisabled: true,
					width: gColdWidth_LevelNm,
					dataIndex: 'LEVEL_NAME',
					locked: true
				},
				{
					text: replaceLocale('사원성명'),
					sortable: true,
					menuDisabled: true,
					width: gColdWidth_BaseNmHR,
					dataIndex: 'BASE_NAME',
					locked: true
				},
				{
					text: replaceLocale('근태적용일자'),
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
							text: replaceLocale('From'),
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
							text: replaceLocale('To'),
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