Ext.define('iPlusERP.view.QC.WQC500.WQC501_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WQC501_VW',
	controller: 'WQC501_CT',
	viewModel: 'WQC501_ST',
	layout: {
		type: 'vbox',
		align: 'stretch'
	},
	dockedItems: [
		{
			xtype: 'commonToolbar2',
		}
	],
	tbar: [
		{
			xtype: 'fieldset',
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
				margin: '0 5 5 0',
				fieldDefaults: {
					labelSeparator: ''
				}
			},
			items: [
				{
					xtype: 'fieldcontainer',
					itemId: 'search_year',
					layout: {
						type: 'hbox',
						align: 'stertch'
					},
					fieldLabel: '조회년도',
					labelAlign: 'right',
					labelSeparator: ' ',
					labelWidth: 90,
					items: [
						{
							xtype: 'button',
							itemId: 'btn_ArrowLeft',
							iconCls: 'x-fa fa-angle-left'
						},
						{
							xtype: 'datefield',
							itemId: 'df_year',
							fieldStyle: 'text-align:center;',
							width: 100,
							format: 'Y',
							value: new Date(),
							editable: false,
							readOnly: true
						},
						{
							xtype: 'button',
							itemId: 'btn_ArrowRight',
							iconCls: 'x-fa fa-angle-right'
						}
					]
				}
			]
		}
	],
	items: [
		{
			xtype: 'tabpanel',
			flex: 1,
			activeTab: 1,
			deferredRender: false,
			items: [
				{
					xtype: 'pivotgrid',
					title: '거래처-대분류',
					excelTitle: '입출고현황(거래처-대분류)',
					itemId: 'pgrid_01',
					selModel: {
						type: 'cellmodel'
					},
					multiSelect: true,
					columnLines: true,
					enableLocking: true,
					// startRowGroupsCollapsed: false,
					// startColGroupsCollapsed: false,
					plugins: {
						pivotexporter: true,
						gridfilters: true
					},
					matrix: {
						type: 'local',
						textRowLabels: '사업장(거래처, 대분류)',
						compactViewColumnWidth: 210,
						viewLayoutType: 'compact',
						aggregate: [{
							dataIndex: 'value',
							header: 'Total',
							aggregator: 'sum',
							width: 90,
							renderer: Ext.util.Format.numberRenderer('0,000.0'),
							exportStyle: [{
								alignment: {
									horizontal: 'Right'
								}
							}, {
								type: 'html',
								alignment: {
									horizontal: 'Right'
								},
								font: {
									bold: true,
									italic: true
								}
							}]
						}],
						leftAxis: [{
							dataIndex: 'PLANT_NAME',
							header: '사업부서'
						}, {
							dataIndex: 'CUSTOMER_NAME',
							header: '거래처명',
							sortable: false
						}, {
							dataIndex: 'ITEM_NAME',
							header: '대분류',
							sortable: false
						}],
						topAxis: [{
							dataIndex: 'YEAR_MONTH',
							header: '년월'
						}, {
							dataIndex: 'GUBUN_CODE',
							header: '구분명',
							labelRenderer: function (value) {
								if (value == '01') {
									return '입고수량';
								} else if (value == '02') {
									return '재수리입고';
								} else if (value == '03') {
									return '총출고';
								} else if (value == '04') {
									return '반납';
								} else if (value == '05') {
									return '실출고';
								}
							}
						}]
					}
				},
				{
					xtype: 'pivotgrid',
					title: '대분류-거래처',
					excelTitle: '입출고현황(대분류-거래처)',
					itemId: 'pgrid_02',
					selModel: {
						type: 'cellmodel'
					},
					multiSelect: true,
					columnLines: true,
					enableLocking: true,
					// startRowGroupsCollapsed: false,
					// startColGroupsCollapsed: false,
					plugins: {
						pivotexporter: true,
						gridfilters: true
					},
					matrix: {
						type: 'local',
						textRowLabels: '사업장(대분류, 거래처)',
						compactViewColumnWidth: 210,
						viewLayoutType: 'compact',
						aggregate: [{
							dataIndex: 'value',
							header: 'Total',
							aggregator: 'sum',
							width: 90,
							renderer: Ext.util.Format.numberRenderer('0,000.0'),
							exportStyle: [{
								alignment: {
									horizontal: 'Right'
								}
							}, {
								type: 'html',
								alignment: {
									horizontal: 'Right'
								},
								font: {
									bold: true,
									italic: true
								}
							}]
						}],
						leftAxis: [{
							dataIndex: 'PLANT_NAME',
							header: '사업부서'
						}, {
							dataIndex: 'ITEM_NAME',
							header: '대분류',
							sortable: false
						}, {
							dataIndex: 'CUSTOMER_NAME',
							header: '거래처명',
							sortable: false
						}],
						topAxis: [{
							dataIndex: 'YEAR_MONTH',
							header: '년월'
						}, {
							dataIndex: 'GUBUN_CODE',
							header: '구분명',
							labelRenderer: function (value) {
								if (value == '01') {
									return '입고수량';
								} else if (value == '02') {
									return '재수리입고';
								} else if (value == '03') {
									return '총출고';
								} else if (value == '04') {
									return '반납';
								} else if (value == '05') {
									return '실출고';
								}
							}
						}]
					}
				}
			]
		}
	]
});