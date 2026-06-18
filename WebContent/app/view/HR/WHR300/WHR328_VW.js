/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>월별근태집계
 * 파  일  명 : WHR328_VW.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2020.02.11
 * 수정이력 
 *    1. 2020.01.14
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 월별근태집계 view
 ***************************************************************************/
var me = this;
var today = new Date();
var mm = (today.getMonth() + 1).toString(); //January is 0!
var yyyy = (today.getFullYear()).toString();
mm = (mm[1] ? mm : '0' + mm[0]);

Ext.define('iPlusERP.view.HR.WHR300.WHR328_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR328_VW',
	requires: [
		'iPlusERP.controller.HR.WHR300.WHR328_CT',
		'iPlusERP.store.HR.WHR300.WHR328_ST'
	],
	controller: 'WHR328_CT',

	viewModel: {
		type: 'WHR328_ST'
	},
	layout: {
		type: 'vbox',
		align: 'stretch'
	},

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
									itemId: 'WHR328_VW_cboFactory',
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
									itemId: 'WHR328_VW_cboJiGroup',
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
									itemId: 'WHR328_VW_Previous',
									width: 30,
									iconCls: 'x-fa fa-angle-left'
								},
								{
									xtype: 'textfield',
									itemId: 'WHR328_VW_yymm',
									name: 'searchField',
									width: 99,
									value: yyyy + '-' + mm,
									fieldStyle: 'text-align:center;'
								},
								{
									xtype: 'button',
									itemId: 'WHR328_VW_Next',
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
									itemId: 'WHR328_VW_cboPayType',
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
									id: 'WHR328_VW_tfTotalSearch',
									itemId: 'WHR328_VW_tfTotalSearch',
									fieldLabel: replaceLocale('통합검색'),
									inputType: 'search',
									checkChangeBuffer: 300,
									enableKeyEvents: true,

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
			itemId: 'WHR328_VW_grid_01',
			reference: 'WHR328_VW_grid_01',
			title: replaceLocale('월별 근태 집계'),
			flex: 1.1,
			margin: '0 5 8 5',
			columnLines: true,
			scrollable: true,
			bind: {
				store: '{store_01}'
			},

			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false
			},

			columns: [
				{
					xtype: 'rownumberer',
					text: 'No'
				},
				{
					xtype: 'gridcolumn',
					sortable: true,
					menuDisabled: true,
					text: replaceLocale('부서명'),
					width: 120,
					dataIndex: 'DEPARTMENT_NAME'
				},
				{
					style: 'text-align:center;',
					align: 'center',
					dataIndex: 'EMPLOYEE_NO',
					text: replaceLocale('사원번호'),
					width: gColdWidth_EmpNo,
					menuDisabled: true,
					sortable: true
				},
				{
					xtype: 'gridcolumn',
					style: 'text-align:center;',
					align: 'left',
					dataIndex: 'LEVEL_NAME',
					text: replaceLocale('직위'),
					width: 120,
					menuDisabled: true,
					sortable: true
				},
				{
					text: replaceLocale('사진'),
					width: 80,
					align: 'center',
					renderer: 'onrendererPictuerColumn',
				},
				{
					xtype: 'gridcolumn',
					style: 'text-align:center;',
					dataIndex: 'BASE_NAME',
					text: replaceLocale('사원명'),
					width: gColdWidth_BaseNmHR,
					menuDisabled: true,
					sortable: true
				},
				{
					text: replaceLocale('지각'),
					columns: [
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'JI_SUM_CNT',
							text: '횟수',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						},
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'JI_SUM_TIME',
							text: '시간',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						}
					]
				},
				{
					text: replaceLocale('조퇴'),
					columns: [
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'JO_SUM_CNT',
							text: '횟수',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						},
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'JO_SUM_TIME',
							text: '시간',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						}
					]
				},
				{
					text: replaceLocale('외출'),
					columns: [
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'OI_SUM_CNT',
							text: '횟수',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						},
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'OI_SUM_TIME',
							text: '시간',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						}
					]
				},
				{
					text: replaceLocale('연장'),
					columns: [
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'ADD_SUM_CNT',
							text: '횟수',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						},
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'ADD_SUM_TIME',
							text: '시간',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						}
					]
				},
				{
					text: replaceLocale('야간'),
					columns: [
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'NIGHT_SUM_CNT',
							text: '횟수',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						},
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'NIGHT_SUM_TIME',
							text: '시간',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						}
					]
				},
				{
					text: replaceLocale('휴일연장'),
					columns: [
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'REST_SUM_CNT',
							text: '횟수',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						},
						{
							xtype: 'numbercolumn',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: true,
							editable: false,
							width: 50,
							dataIndex: 'REST_SUM_TIME',
							text: '시간',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								if (parseFloat(value) > 0) {
									newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
								} else {
									newvalue = value;
								}
								return newvalue;
							}
						}
					]
				},
				// {
				// 	text: '휴일야간',
				// 	columns: [
				// 		{
				// 			xtype: 'numbercolumn',
				// 			style: 'text-align:center;',
				// 			align: 'center',
				// 			menuDisabled: true,
				// 			sortable: true,
				// 			editable: false,
				// 			width: 50,
				// 			dataIndex: 'REST_NIGHT_SUM_CNT',
				// 			text: '횟수',
				// 			renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
				// 				var newvalue;
				// 				if (parseFloat(value) > 0) {
				// 					newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
				// 				} else {
				// 					newvalue = value;
				// 				}
				// 				return newvalue;
				// 			}
				// 		},
				// 		{
				// 			xtype: 'numbercolumn',
				// 			style: 'text-align:center;',
				// 			align: 'center',
				// 			menuDisabled: true,
				// 			sortable: true,
				// 			editable: false,
				// 			width: 50,
				// 			dataIndex: 'REST_NIGHT_SUM_TIME',
				// 			text: '시간',
				// 			renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
				// 				var newvalue;
				// 				if (parseFloat(value) > 0) {
				// 					newvalue = "<span style='color:black; font-weight:bold' >" + value + "</span>";
				// 				} else {
				// 					newvalue = value;
				// 				}
				// 				return newvalue;
				// 			}
				// 		}
				// 	]
				// }
			]
		},

		{
			xtype: 'container',
			layout: {
				type: 'hbox',
				align: 'stretch'
			},
			flex: 1,
			margin: '0 5 5 5',

			items: [
				/* 일근태 상세 */
				{
					xtype: 'grid',
					title: replaceLocale('일근태 상세정보'),
					flex: 2.2,
					margin: '0 8 0 0',
					itemId: 'WHR328_VW_grid_02',
					columnLines: true,
					scrollable: true,

					bind: {
						store: '{store_02}'
					},

					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>'
					},
					plugins: [
						{
							ptype: 'gridexporter',
						}
					],
					columns: [
						{
							xtype: 'rownumberer',
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('근태일자'),
							width: 90,
							dataIndex: 'DU_YMD_DATE',
							renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
								var newvalue;
								var HdGbn;

								HdGbn = record.getData().HD_GBN;

								if (HdGbn == '001') {
									newvalue = "<span style='color:black;' >" + value + "</span>";
								}
								else if (HdGbn == '002' || HdGbn == '003' || HdGbn == '004') {
									newvalue = "<span style='color:blue;' >" + value + "</span>";
								}
								else {
									newvalue = "<span style='color:red;' >" + value + "</span>";
								}
								return newvalue;
							}
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: true,
							menuDisabled: true,
							text: replaceLocale('근태구분'),
							width: 100,
							dataIndex: 'CODE_NAME_FULL'
						},

						{
							text: replaceLocale('출퇴근시간정보'),
							columns: [
								{
									text: replaceLocale('출근'),
									sortable: true,
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 80,
									dataIndex: 'WG_PRDFROM',//            	                    
									renderer: function (value) {
										return value.replace(/^(\d{2})(\d{2})$/, '$1:$2');
									},
									exportRenderer: true

								},
								{
									text: replaceLocale('퇴근'),
									sortable: true,
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 80,
									dataIndex: 'WG_PRDTO',//            	                   
									renderer: function (value) {
										return value.replace(/^(\d{2})(\d{2})$/, '$1:$2');
									},
									exportRenderer: true
								},
								{
									text: replaceLocale('비고'),
									sortable: true,
									menuDisabled: true,
									width: 150,
									dataIndex: 'REMARK',
									exportRenderer: true
								}
							]
						},
						{
							text: replaceLocale('지각'),
							columns: [
								{
									xtype: 'numbercolumn',
									style: 'text-align:center;',
									align: 'center',
									menuDisabled: true,
									sortable: true,
									editable: false,
									width: 50,
									dataIndex: 'JI_SUM_CNT',
									text: replaceLocale('횟수'),
									renderer: function (value, meta, record) {
										if (record.get('JI_SUM_CNT') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									}
								},
								{
									xtype: 'numbercolumn',
									style: 'text-align:center;',
									align: 'center',
									menuDisabled: true,
									sortable: false,
									editable: false,
									width: 50,
									dataIndex: 'JI_SUM_TIME',
									text: replaceLocale('시간'),
									renderer: function (value, meta, record) {
										if (record.get('JI_SUM_TIME') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									}
								}
							]
						},
						{
							text: replaceLocale('조퇴'),
							columns: [
								{
									text: replaceLocale('횟수'),
									xtype: 'numbercolumn',
									sortable: true,
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 50,
									dataIndex: 'JO_SUM_CNT',
									renderer: function (value, meta, record) {
										if (record.get('JO_SUM_CNT') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									},
									exportRenderer: true

								},
								{
									text: replaceLocale('시간'),
									sortable: true,
									xtype: 'numbercolumn',
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 50,
									dataIndex: 'JO_SUM_TIME',
									renderer: function (value, meta, record) {
										if (record.get('JO_SUM_TIME') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									},
									exportRenderer: true
								},
							]
						},
						{
							text: replaceLocale('외출'),
							columns: [
								{
									text: replaceLocale('횟수'),
									xtype: 'numbercolumn',
									sortable: true,
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 50,
									dataIndex: 'OI_SUM_CNT',
									renderer: function (value, meta, record) {
										if (record.get('OI_SUM_CNT') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									},
									exportRenderer: true

								},
								{
									text: replaceLocale('시간'),
									sortable: true,
									xtype: 'numbercolumn',
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 50,
									dataIndex: 'OI_SUM_TIME',
									renderer: function (value, meta, record) {
										if (record.get('OI_SUM_TIME') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									},
									exportRenderer: true
								}
							]
						},
						{
							text: replaceLocale('연장'),
							columns: [
								{
									xtype: 'numbercolumn',
									style: 'text-align:center;',
									align: 'center',
									menuDisabled: true,
									sortable: false,
									editable: false,
									width: 50,
									dataIndex: 'ADD_SUM_CNT',
									text: replaceLocale('횟수'),
									renderer: function (value, meta, record) {
										if (record.get('ADD_SUM_CNT') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value
										}
									}
								},
								{
									xtype: 'numbercolumn',
									style: 'text-align:center;',
									align: 'center',
									menuDisabled: true,
									sortable: false,
									editable: false,
									width: 50,
									dataIndex: 'ADD_SUM_TIME',
									text: replaceLocale('시간'),
									renderer: function (value, meta, record) {
										if (record.get('ADD_SUM_TIME') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									},
								}
							]
						},
						{
							text: replaceLocale('야간'),
							columns: [
								{
									text: replaceLocale('횟수'),
									sortable: true,
									xtype: 'numbercolumn',
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 50,
									dataIndex: 'NIGHT_SUM_CNT',
									renderer: function (value, meta, record) {
										if (record.get('NIGHT_SUM_CNT') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									},
									exportRenderer: true

								},
								{
									text: replaceLocale('시간'),
									sortable: true,
									xtype: 'numbercolumn',
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 50,
									dataIndex: 'NIGHT_SUM_TIME',
									renderer: function (value, meta, record) {
										if (record.get('NIGHT_SUM_TIME') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									},
									exportRenderer: true
								}
							]
						},
						{
							text: replaceLocale('휴일연장'),
							columns: [
								{
									text: replaceLocale('횟수'),
									sortable: true,
									xtype: 'numbercolumn',
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 50,
									dataIndex: 'RESET_SUME_CNT',
									renderer: function (value, meta, record) {
										if (record.get('RESET_SUME_CNT') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									},
									exportRenderer: true

								},
								{
									text: replaceLocale('시간'),
									sortable: true,
									xtype: 'numbercolumn',
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 50,
									dataIndex: 'RESET_SUME_TIME',
									renderer: function (value, meta, record) {
										if (record.get('RESET_SUME_TIME') == 0) {
											return Ext.util.Format.number(value, '0.0');
										} else {
											meta.tdStyle = 'border:1px solid #3867E8;';
											return '<span style="font-weight:bold" data-qtip="Required">' + value;
										}
									},
									exportRenderer: true
								}
							]
						},
						// {
						// 	text: '휴일야간',
						// 	columns: [
						// 		{
						// 			text: '횟수',
						// 			sortable: true,
						// 			xtype: 'numbercolumn',
						// 			menuDisabled: true,
						// 			style: 'text-align:center',
						// 			align: 'center',
						// 			width: 50,
						// 			dataIndex: 'RESET_NIGHT_SUME_CNT',
						// 			renderer: function (value, meta, record) {
						// 				if (record.get('RESET_NIGHT_SUME_CNT') == 0) {
						// 					return Ext.util.Format.number(value, '0.0');
						// 				} else {
						// 					meta.tdStyle = 'border:1px solid #3867E8;';
						// 					return '<span style="font-weight:bold" data-qtip="Required">' + value;
						// 				}
						// 			},
						// 			exportRenderer: true

						// 		},
						// 		{
						// 			text: '시간',
						// 			sortable: true,
						// 			xtype: 'numbercolumn',
						// 			menuDisabled: true,
						// 			style: 'text-align:center',
						// 			align: 'center',
						// 			width: 50,
						// 			dataIndex: 'RESET_NIGHT_SUME_TIME',
						// 			renderer: function (value, meta, record) {
						// 				if (record.get('RESET_NIGHT_SUME_TIME') == 0) {
						// 					return Ext.util.Format.number(value, '0.0');
						// 				} else {
						// 					meta.tdStyle = 'border:1px solid #3867E8;';
						// 					return '<span style="font-weight:bold" data-qtip="Required">' + value;
						// 				}
						// 			},
						// 			exportRenderer: true
						// 		}
						// 	]
						// }
					]
				},

				/* 연간 연차 사용 현황 */
				{
					xtype: 'grid',
					title: replaceLocale('년간 연차 사용 현황'),
					flex: 1,
					itemId: 'WHR328_VW_grid_03',
					columnLines: true,
					scrollable: true,

					bind: {
						store: '{store_03}'
					},

					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>'
					},

					columns: [
						{
							xtype: 'rownumberer',
							text: 'No'
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							width: 120,
							dataIndex: 'DU_YMD',
							text: replaceLocale('사용일자'),
							exportRenderer: true,
							menuDisabled: true,
							hideable: false,
							sortable: true,
							draggable: false
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							dataIndex: 'CODE_NAME_FULL',
							text: replaceLocale('사용구분'),
							width: 120,
							menuDisabled: true,
							sortable: true,
							hideable: false,
							draggable: false,
							renderer: function (value, meta, record) {

								value_data = record.get('CODE_ID2');
								//출장[007],교육[017],훈련[006],병가[016]
								if (value_data == '007' || value_data == '008' || value_data == '017' || value_data == '006' || value_data == '016') {
									newvalue = "<span style='color:blue;' >" + value + "</span>";
								}
								//연차[003],반차[004],무급휴가[005]
								else if (value_data == '003' || value_data == '004' || value_data == '005') {
									newvalue = "<span style='color:red;' >" + value + "</span>";
								}
								else {
									newvalue = "<span style='color:black;' >" + value + "</span>";
								}

								if (value == null || value == 'null') {
									value = '';
									newvalue = value;
								}

								return newvalue;
							}
						}
					]
				}
			]
		}
	]

});