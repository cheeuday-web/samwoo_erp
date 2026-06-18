/***************************************************************************
 * 프로그램명 : 그룹웨어 > 결재문서 현황 > 개인별 근태종합집계
 * 파  일  명 : FrmEA115
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.02.24
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 * 수  정  자 : 고혜미
 * 수  정  일 : 2026.02.24
 * 설      명 : 개인별 근태종합집계 view
 ***************************************************************************/
var me = this;
var today = new Date();
var mm = (today.getMonth() + 1).toString(); //January is 0!
var yyyy = (today.getFullYear()).toString();
mm = (mm[1] ? mm : '0' + mm[0]);

Ext.define('iPlusERP.view.WGW001.FrmEA115', {
	extend: 'Ext.panel.Panel',
	xtype: 'FrmEA115',

	controller: 'FrmEA115',
	viewModel: {
		type: 'FrmEA115',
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
									itemId: 'FrmEA115_Previous',
									width: 30,
									iconCls: 'x-fa fa-angle-left'
								},
								{
									xtype: 'textfield',
									itemId: 'FrmEA115_yymm',
									name: 'searchField',
									width: 99,
									value: yyyy + '-' + mm,
									fieldStyle: 'text-align:center;'
								},
								{
									xtype: 'button',
									itemId: 'FrmEA115_Next',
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
			itemId: 'gridFrmEA115_01',
			reference: 'gridFrmEA115_01',
			title: '개인별 월별 근태 집계',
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
					text: '부서명',
					width: 120,
					dataIndex: 'DEPARTMENT_NAME'
				},
				{
					style: 'text-align:center;',
					align: 'center',
					dataIndex: 'EMPLOYEE_NO',
					text: '사원번호',
					width: gColdWidth_EmpNo,
					menuDisabled: true,
					sortable: true
				},
				{
					xtype: 'gridcolumn',
					style: 'text-align:center;',
					align: 'left',
					dataIndex: 'LEVEL_NAME',
					text: '직위',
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
					text: '사원명',
					width: gColdWidth_BaseNmHR,
					menuDisabled: true,
					sortable: true
				},
				{
					text: '지각',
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
					text: '조퇴',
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
					text: '외출',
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
					text: '연장',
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
					text: '야간',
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
					text: '휴일연장',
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
					title: '일근태 상세정보',
					flex: 2.2,
					margin: '0 8 0 0',
					itemId: 'gridFrmEA115_02',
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
							text: 'No'
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: true,
							menuDisabled: true,
							text: '근태일자',
							width: 90,
							dataIndex: 'DU_YMD_DATE'
						},
						{
							xtype: 'gridcolumn',
							style: 'text-align:center;',
							align: 'center',
							sortable: true,
							menuDisabled: true,
							text: '근태구분',
							width: 100,
							dataIndex: 'CODE_NAME_FULL'
						},

						{
							text: '출퇴근시간정보',
							columns: [
								{
									text: '출근',
									sortable: true,
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 100,
									dataIndex: 'WG_PRDFROM',//            	                    
									renderer: function (value) {
										return value.replace(/^(\d{2})(\d{2})$/, '$1:$2');
									},
									exportRenderer: true

								},
								{
									text: '퇴근',
									sortable: true,
									menuDisabled: true,
									style: 'text-align:center',
									align: 'center',
									width: 100,
									dataIndex: 'WG_PRDTO',//            	                   
									renderer: function (value) {
										return value.replace(/^(\d{2})(\d{2})$/, '$1:$2');
									},
									exportRenderer: true
								},
								{
									text: '비고',
									sortable: true,
									menuDisabled: true,
									width: 200,
									dataIndex: 'REMARK',
									exportRenderer: true
								}
							]
						},
						{
							text: '지각',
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
									text: '시간',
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
							text: '조퇴',
							columns: [
								{
									text: '횟수',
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
									text: '시간',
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
							text: '외출',
							columns: [
								{
									text: '횟수',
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
									text: '시간',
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
							text: '연장',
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
									text: '횟수',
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
									text: '시간',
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
							text: '야간',
							columns: [
								{
									text: '횟수',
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
									text: '시간',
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
							text: '휴일연장',
							columns: [
								{
									text: '횟수',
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
									text: '시간',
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
					title: '년간 연차 사용 현황',
					flex: 1,
					itemId: 'gridFrmEA115_03',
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
							text: '사용일자',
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
							text: '사용구분',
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