/***************************************************************************
* 프로그램명 : 인사급여>근태관리>결근자현황\\\\\\\\\\\\\\\\------------------------------
 * 파  일  명 : WHR310_VW.js
 * 작  성  자 : 박전기
 * 작  성  일 : 2019.03.06
 * 설      명 : 결근자현황
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR300.WHR310_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR310_VW',
	requires: [
		'iPlusERP.controller.HR.WHR300.WHR310_CT',
		'iPlusERP.store.HR.WHR300.WHR310_ST'
	],
	controller: 'WHR310_CT',

	viewModel: {
		type: 'WHR310_ST'
	},
	layout: 'fit',

	dockedItems: [
		{
			xtype: 'commonToolbar2',
		},
	],

	items: [
		{
			xtype: 'panel',
			region: 'center',
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			dockedItems: [
				{
					xtype: 'toolbar',
					dock: 'top',
					padding: '0 10px 10px 10px',
					items: [
						{
							xtype: 'fieldset',
							flex: 1,
							margin: 0,
							collapsible: true,
							title: replaceLocale('상세검색'),
							layout: {
								type: 'vbox',
								align: 'stretch'
							},
							items: [
								{
									xtype: 'fieldcontainer',
									flex: 1,
									margin: 0,
									fieldLabel: 'Label',
									hideLabel: true,
									layout: {
										type: 'hbox',
										align: 'stretch',
										padding: '0 0 1px 0'
									},
									items: [
										{
											xtype: 'fieldcontainer',
											margin: 0,
											fieldLabel: 'Label',
											hideLabel: true,
											layout: {
												type: 'vbox',
												align: 'left',
												padding: '0 0 1px 0'
											},
											items: [
												{
													xtype: 'combobox',
													itemId: 'WHR310_VW_cboFactory',
													fieldLabel: replaceLocale('회사명'),
													queryMode: 'local',
													displayField: 'CODE_NAME_FULL',
													valueField: 'CODE_ID2',
													bind: {
														store: '{cboStore_Factory}'
													},
													editable: false,
													enableKeyEvents: true
												},
												{
													xtype: 'datefield',
													itemId: 'WHR310_VW_DUYMD',
													fieldLabel: replaceLocale('근태일자'),
													format: 'Y-m-d',
													enableKeyEvents: true,
													editable: false,
													value: new Date()
												},
												{
													xtype: 'textfield',
													itemId: 'WHR310_VW_Dept',
													fieldLabel: replaceLocale('부서명'),
													inputType: 'search',
													checkChangeBuffer: 300,
													enableKeyEvents: true,
													triggers: {
														search: {
															cls: 'x-form-search-trigger',
															hideOnReadOnly: false,
															handler: 'onOpenWindow'
														}
													}
												},
												{
													xtype: 'textfield',
													itemId: 'WHR310_VW_TotalSch',
													fieldLabel: replaceLocale('통합검색'),
													inputType: 'search',
													checkChangeBuffer: 300,
													enableKeyEvents: true
												},
												{
													xtype: 'checkboxfield',
													itemId: 'WHR310_VW_Chk',
													value: false,
													margin: '0 5 0 100',
													labelWidth: 70,
													width: 150,
													boxLabel: replaceLocale('메신저 알림'),
													checked: false,
													hidden: true
												},
												{
													xtype: 'textfield',
													itemId: 'WHR310_VW_Dept_Code',
													name: 'DEPT_CODE',
													hidden: true
												},
											]
										},
										{
											padding: '0 25 0 0'
										},
										{
											xtype: 'panel',
											title: replaceLocale('검색조건'),
											itemId: 'WHR310_VW_panel_01',
											ui: 'panelCls_04',
											width: 200,
											height: 120,
											layout: {
												type: 'vbox',
												align: 'stretch',
												pack: 'center'
											},
											border: true,
											scrollable: true
										},
										/*{
											xtype: 'grid',
											id: 'WHR310_VW_grid_02',
											reference: 'addrManGrid',
											title: '수신자 선택',
											maxHeight: 150,
											width: 400,
											margin: '0 0 10 0',
											bind: {
												store: '{store_03}'
											},
											tools: [
												{
													type: 'pin',
													tooltip: '즐겨찾기',
													handler: 'onRelationEmpAdd'
												},
												{
													type: 'plus',
													tooltip: '임직원 추가',
													handler: 'onAfterEmpAdd'
												},
												{
													type: 'save',
													tooltip: '통보',
													handler: 'onApprovalApp'
												}
											],
											viewConfig: {
												emptyText: '<center>수신자가 없습니다.</center>',
												stripeRows: false,
												enableTextSelection: false,
												getRowClass: function (record) {
													return 'boldText';
												}
											},
											columns: [
												{
													xtype: 'rownumberer',
													style: 'text-align:center;',
													align: 'center',
													width: gColdWidth_RowNumber3,
													text: 'No'
												},
												{
													text: '부서명',
													flex: 1,
													align: 'center',
													menuDisabled: true,
													dataIndex: 'DEPARTMENT_NAME'
												},
												{
													text: '직위',
													flex: 1,
													align: 'center',
													menuDisabled: true,
													dataIndex: 'LEVEL_NAME'
												},
												{
													text: '사원성명',
													flex: 1,
													align: 'center',
													menuDisabled: true,
													dataIndex: 'BASE_NAME'
												},
												{
													text: '확인일',
													flex: 1,
													align: 'center',
													menuDisabled: true,
													dataIndex: 'EXE_TIME',
													renderer: function (value, meta, record) {
														if (value.replace(/\s/g, "") != "") {
															value = '<span style="color:#35BAF6;">' + value.substring(0, 4) + '-' + value.substring(4, 6) + '-' + value.substring(6, 8) + '</span>';
														} else {
															OPEN_TIME = record.get('OPEN_TIME');
															if (OPEN_TIME.replace(/\s/g, "") != "") {
																value = '<span style="color:#808080;">' + OPEN_TIME.substring(0, 4) + '-' + OPEN_TIME.substring(4, 6) + '-' + OPEN_TIME.substring(6, 8) + '</span>';
															}
														}
														return value;
													},
													hidden: true,
												},
												{
													xtype: 'actioncolumn',
													text: '삭제',
													width: 50,
													align: 'center',
													menuDisabled: true,
													sortable: false,
													autoSizeColumn: true,
													items: [
														{
															iconCls: 'x-fa fa-minus-square',
															handler: 'onRowRemove'
														}
													]
												}
											],
										},*/
									]
								},
								{
									xtype: 'component',
									hidden: true,
									html: '<form id="printForm_WHR310">'
										+ '<input name="FACTORY_CODE">'
										+ '<input name="PRINT_DATE">'
										+ '<input name="PRINT_USER">'
										+ '<input name="PRINT_DEPT">'
										+ '<input name="DU_YMD">'
										+ '<input name="VIEW_FLAG">'
										+ '<input name="DEPARTMENT_CODE">'
										+ '<input name="TOTAL_SEARCH">'
										+ '</form>'
								}
							]
						}
					]
				}
			],
			items: [
				{
					xtype: 'gridpanel',
					itemId: 'WHR310_VW_grid_01',
					title: replaceLocale('결근자 현황'),
					flex: 1,
					padding: '0 10px 10px 10px',
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: false,
						enableTextSelection: false,
						getRowClass: function (record) {
							if (parseInt(record.get('ROW_NUM')) % 2 != 0) {
								return 'RowBackColorHR5';
							}
							return '';
						}
					},
					bind: {
						store: '{store_01}'
					},
					plugins: [
						{
							ptype: 'gridexporter',
						}
					],
					columns: [
						{
							xtype: 'rownumberer'
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('부서명'),
							width: gColdWidth_DeptNm,
							dataIndex: 'DEPARTMENT_NAME',
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('사원번호'),
							width: gColdWidth_EmpNo,
							dataIndex: 'EMPLOYEE_NO',
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('직위'),
							width: gColdWidth_LevelNm,
							dataIndex: 'LEVEL_NAME',
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('사원성명'),
							width: gColdWidth_BaseNmHR,
							dataIndex: 'BASE_NAME',
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'left',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('출근구분'),
							width: 70,
							dataIndex: 'WG_ATTEND_GBN_NAME',
							renderer: 'onRenderer_01',
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: false,
							menuDisabled: true,
							width: 80,
							dataIndex: 'FROM_TIME',
							text: replaceLocale('출근시간'),
							exportRenderer: true,
							renderer: function (value) {
								if (!value) return '';
								return value.replace(/^(\d{2})(\d{2})$/, '$1:$2');
							}
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: false,
							menuDisabled: true,
							width: 80,
							dataIndex: 'TO_TIME',
							text: replaceLocale('퇴근시간'),
							exportRenderer: true,
							renderer: function (value) {
								if (!value) return '';
								return value.replace(/^(\d{2})(\d{2})$/, '$1:$2');
							}
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: false,
							menuDisabled: true,
							width: 80,
							dataIndex: 'NOT_KT_CNT',
							text: replaceLocale('결근여부'),
							renderer: 'onRenderer_ValueIcon',
							exportRenderer: function (value) { return (parseInt(value) > 0) ? 'V' : ''; }
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: false,
							menuDisabled: true,
							width: 80,
							dataIndex: 'JI_CNT',
							text: replaceLocale('지각여부'),
							renderer: 'onRenderer_ValueIcon',
							exportRenderer: function (value) { return (parseInt(value) > 0) ? 'V' : ''; }
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: false,
							menuDisabled: true,
							width: 80,
							dataIndex: 'JO_CNT',
							text: replaceLocale('조퇴여부'),
							renderer: 'onRenderer_ValueIcon',
							exportRenderer: function (value) { return (parseInt(value) > 0) ? 'V' : ''; }
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: false,
							menuDisabled: true,
							width: 80,
							dataIndex: 'OU_CNT',
							text: replaceLocale('외출여부'),
							renderer: 'onRenderer_ValueIcon',
							exportRenderer: function (value) { return (parseInt(value) > 0) ? 'V' : ''; }
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: false,
							menuDisabled: true,
							width: 80,
							dataIndex: 'HU_CNT',
							text: replaceLocale('휴가여부'),
							renderer: 'onRenderer_ValueIcon',
							exportRenderer: function (value) { return (parseInt(value) > 0) ? 'V' : ''; }
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: false,
							menuDisabled: true,
							width: 80,
							dataIndex: 'YC_CNT',
							text: replaceLocale('연차여부'),
							renderer: 'onRenderer_ValueIcon',
							exportRenderer: function (value) { return (parseInt(value) > 0) ? 'V' : ''; }
						}
					]
				}
			]
		}
	]
});
