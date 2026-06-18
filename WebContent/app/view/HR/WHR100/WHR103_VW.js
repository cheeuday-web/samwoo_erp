/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 증명서발급
 * 파  일  명 : WHR103_VW
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.05.07
 * 수정이력 
 *    1. 2019.05.07
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 *   2. 2024.04.15
 *       - 수정자   : 김유진
 *       - 수정내역 : 삼우 UI에 맞게 변경

 * 설      명 : 증명서발급 View
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR100.WHR103_VW', {
	extend: 'Ext.form.Panel',
	xtype: 'WHR103_VW',

	controller: 'WHR103',
	viewModel: 'WHR103',

	layout: {
		type: 'border',
		align: 'stretch'
	},

	dockedItems: [
		{
			xtype: 'commonToolbar2'
		}
	],

	tbar: [
		{
			xtype: 'fieldset',
			width: '100%',
			flex: 1,
			title: replaceLocale('상세검색'),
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
					layout: {
						type: 'vbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								margin: '0 5 0 0'
							},
							items: [
								{
									xtype: 'combobox',
									itemId: 'cboPlant',
									beforeLabelTextTpl: [
										'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
									],
									fieldLabel: '회사명',
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCombo_Plant}'
									},
									editable: false,
									enableKeyEvents: true,
								},
								{
									xtype: 'checkboxfield',
									itemId: 'ck_worker',
									boxLabel: replaceLocale('재직자'),
									value: true
								},
								{
									xtype: 'checkboxfield',
									itemId: 'ck_Retired',
									boxLabel: replaceLocale('퇴사자'),

								},
								{
									xtype: 'tbspacer',
									flex: 1
								},
								{
									xtype: 'textfield',
									itemId: 'tf_Search',
									name: 'tf_Search',
									fieldLabel: '통합검색',
									flex: 1,
									emptyText: replaceLocale('부서명, 사원번호, 직위, 사원성명'),
									inputType: 'search',
									checkChangeBuffer: 300,
									enableKeyEvents: true
								}

							]
						}
					]
				}
			],
		}
	],

	items: [
		{
			xtype: 'grid',
			itemId: 'grid_01',
			width: 620,
			region: 'west',
			split: true,
			bind: {
				store: '{gridStore_01}'
			},
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				overItemCls: 'row-over-color-none'
			},
			columns: [
				{
					xtype: 'rownumberer',
				},
				{
					dataIndex: 'DEPARTMENT_NAME',
					width: 150,
					text: '부서명',
				},
				{
					dataIndex: 'EMPLOYEE_NO',
					text: '사원번호',
					width: 80,
					align: 'center'
				},
				{
					dataIndex: 'LEVEL_NAME',
					text: '직위',
					width: 90,
				},
				{
					dataIndex: 'EMPLOYEE_NAME',
					text: '사원성명',
					align: 'center',
					width: 90,
				},
				{
					dataIndex: 'CER_HISTORY',
					text: '최근발급내역',
					width: 150,
				}
			]
		},
		{
			flex: 1,
			layout: {
				type: 'vbox',
				align: 'stretch',
			},
			region: 'center',
			scrollable: true,
			items: [
				{
					xtype: 'form',
					itemId: 'form_01',
					title: replaceLocale('세부정보'),
					minWidth: 1200,
					bodyPadding: 5,
					items: [
						{
							xtype: 'fieldcontainer',
							flex: 1,
							layout: {
								type: 'vbox',
								align: 'stretch',
							},
							items: [
								{
									xtype: 'fieldcontainer',
									flex: 1,
									layout: {
										type: 'hbox',
										align: 'stretch',
									},
									defaults: {
										margin: '0 10 0 0',
									},
									items: [
										{
											xtype: 'textfield',
											name: 'tf_CER_NO',
											itemId: 'tf_CER_NO',
											flex: 1,
											beforeLabelTextTpl: [
												'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
											],
											fieldLabel: '발급번호',
											readOnlyCls: 'fieldReadOnlyCls',
											readOnly: true,
											editable: false
										},
										{
											xtype: 'datefield',
											name: 'dt_CER_DATE',
											itemId: 'dt_CER_DATE',
											flex: 1,
											beforeLabelTextTpl: [
												'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
											],
											fieldLabel: '발급일자',
											allowBlank: false,
											value: new Date()
										},
										{
											xtype: 'combobox',
											name: 'cbo_CER_GBN',
											itemId: 'cbo_CER_GBN',
											flex: 1,
											beforeLabelTextTpl: [
												'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
											],
											fieldLabel: '증명서구분',
											editable: false,
											allowBlank: false,
											queryMode: 'local',
											displayField: 'CODE_NAME',
											valueField: 'CODE_ID',
											bind: {
												store: '{storeCombo_CER_GBN}'
											}
										},
										{
											xtype: 'fieldcontainer',
											flex: 1,
											layout: {
												type: 'hbox',
												align: 'stretch',
											},
											defaults: {
												margin: '0 10 0 0',
											},
										},
									]
								},
								{
									xtype: 'fieldcontainer',
									flex: 1,
									layout: {
										type: 'hbox',
										align: 'stretch',
									},
									defaults: {
										margin: '0 10 0 0',
									},
									items: [
										{
											xtype: 'textfield',
											name: 'tf_CER_USE',
											itemId: 'tf_CER_USE',
											beforeLabelTextTpl: [
												'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
											],
											fieldLabel: '사용용도',
											flex: 2,
										},
										{
											xtype: 'fieldcontainer',
											flex: 2,
										}
									]
								},
								{
									xtype: 'fieldcontainer',
									flex: 1,
									layout: {
										type: 'hbox',
										align: 'stretch',
									},
									defaults: {
										margin: '0 10 0 0',
									},
									items: [
										{
											xtype: 'textfield',
											name: 'tf_CER_PLACE',
											itemId: 'tf_CER_PLACE',
											beforeLabelTextTpl: [
												'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
											],
											fieldLabel: '제출처',
											flex: 2,
										},
										{
											xtype: 'button',
											itemId: 'onBtn_Print',
											ui: 'btnCls_other2',
											text: '증명서발급',
											disabled: true,
											flex: 0.4,
										},
										{
											xtype: 'fieldcontainer',
											flex: 1.6,
										}
									]
								}
							]
						}
					]
				},
				{
					xtype: 'grid',
					itemId: 'grid_02',
					bind: {
						store: '{gridStore_02}'
					},
					viewConfig: {
						enableTextSelection: true,
						emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
						overItemCls: 'row-over-color-none',
					},
					columns: [
						{
							xtype: 'rownumberer'
						},
						{
							xtype: 'checkcolumn',
							text: '삭제',
							dataIndex: 'DELETE_FLAG'
						},
						{
							dataIndex: 'CER_GBN_NAME',
							text: '증명서구분',
							align: 'center',
							width: 120,
						},
						{
							dataIndex: 'CER_NO',
							text: '발급번호',
							align: 'center',
							width: 120,
						},
						{
							dataIndex: 'CER_USE',
							text: '사용용도',
							width: 200,
						},
						{
							dataIndex: 'CER_PLACE',
							text: '제출처',
							width: 200
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'CER_DATE',
							text: '발급일자',
							align: 'center',
							width: 120,
							editor: null
						},
						{
							dataIndex: 'CER_CHARGE_NAME',
							text: '발급자',
							width: 120,
							align: 'center'
						}
					]
				}
			]
		},
		{
			xtype: 'component',
			hidden: true,
			html: '<form id="printForm_WHR103">'
				+ '<input name="FACTORY_CODE">'
				+ '<input name="EMPLOYEE_NO">'
				+ '<input name="CER_GBN">'
				+ '<input name="CER_NO">'
				+ '<input name="OPMAN_CODE">'
				+ '</form>'
		}
	]
});