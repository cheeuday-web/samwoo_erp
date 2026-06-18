
Ext.define('iPlusERP.view.PR.WPR160.WPR161_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WPR161_VW',
	// requires: [
	// 	'iPlusERP.controller.PR.WPR160.WPR161_CT',
	// 	'iPlusERP.store.PR.WPR160.WPR161_ST'
	// ],
	// controller: 'WPR161_CT',
	// viewModel: {
	// 	type: 'WPR161_ST'
	// },
	layout: {
		type: 'vbox',
		align: 'stretch'
	},
	dockedItems: [
		{
			xtype: 'commonToolbar4',
			baseParams: {
				MODULE_ID: 'C0000', // 프로그램 모듈 최상부모코드
				FORM_ID: 'WPR161_VW'	// 프로그램 화면명
			}
		},
		{
			xtype: 'container',
			flex: 1,
			margin: '0 10 0 10',
			items: [
				{
					xtype: 'fieldset',
					flex: 1,
					padding: '0 5 5 5',
					collapsible: true,
					title: '조회조건',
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
									xtype: 'combobox',
									itemId: 'cboPlant',
									beforeLabelTextTpl: [
										'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
									],
									fieldLabel: '회사명',
									labelAlign: 'right',
									labelSeparator: ' ',
									labelWidth: 90,
									editable: false,
									queryMode: 'local',
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
									bind: {
										store: '{storeCombo_Plant}'
									}
								},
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
											iconCls: 'x-fa fa-angle-left fa-2x'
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
											iconCls: 'x-fa fa-angle-right fa-2x'
										}
									]
								},
								{
									xtype: 'textfield',
									itemId: 'tf_EquipNM',
									fieldLabel: '설비명',
									labelAlign: 'right',
									labelSeparator: ' ',
									labelWidth: 90,
									enableKeyEvents: true,
									triggers: {
										clear: {
											cls: 'x-form-clear-trigger',
											hidden: true,
											hideOnReadOnly: false,
											handler: 'onClearTrigger'
										}
									}
								},
								{
									xtype: 'tbspacer',
									flex: 1
								},
								{
									xtype: 'button',
									itemId: 'btn_Move',
									margin: '0 1 0 20',
									text: '자산등록 이동',
								},
							]
						}
					]
				}
			]
		}
	],
	items: [
		{
			xtype: 'panel',
			flex: 1,
			padding: '0 0 0 0',
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			items: [
				{
					xtype: 'gridpanel',
					itemId: 'grid_01',
					flex: 1,
					bind: {
						store: '{gridStore_01}'
					},
					padding: '10 0 0 0',
					columnLines: true,
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: false,
						enableTextSelection: true,
						listeners: {
							refresh: function (dataview) {
								Ext.each(dataview.panel.columns, function (column) {
									if (column.autoSizeColumn == true) {
										column.autoSize();
									}
								});
							}
						}
					},
					features: [{
						ftype: 'summary',
						dock: 'bottom'
					}],
					plugins: [
						{ ptype: 'gridexporter' }
					],
					columns: [
						{
							xtype: 'rownumberer',
							style: 'text-align:center;',
							align: 'center',
							minWidth: 50,
							menuDisabled: true,
							sortable: false
						},
						{

							xtype: 'gridcolumn',
							dataIndex: 'EQUIP_NM',
							text: '검사설비명',
							style: 'text-align:center;',
							align: 'left',
							minWidth: 120,
							menuDisabled: true,
							//    	                    sortable: false,
							autoSizeColumn: true,
						},
						{
							xtype: 'gridcolumn',
							text: '검교정기준',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: false,
							columns: [
								{
									xtype: 'gridcolumn',
									dataIndex: 'INS_ITEM',
									text: '항목',
									style: 'text-align:center;',
									align: 'center',
									minWidth: 100,
								},
								{
									xtype: 'gridcolumn',
									dataIndex: 'EQUIP_SPEC',
									text: '모델명',
									style: 'text-align:center;',
									align: 'center',
									minWidth: 130,
								},

								{
									xtype: 'gridcolumn',
									dataIndex: 'INS_SCOPE',
									text: '측정(사용)<br>범위',
									style: 'text-align:center;',
									align: 'center',
									minWidth: 150,
								},
								{
									xtype: 'gridcolumn',
									dataIndex: 'INS_METHOD',
									text: '방법',
									style: 'text-align:center;',
									align: 'center',
									minWidth: 100,
								},
								{
									xtype: 'gridcolumn',
									dataIndex: 'INS_TERM',
									text: '주기',
									style: 'text-align:center;',
									align: 'center',
									minWidth: 100,
								},
							]
						},
						{
							xtype: 'gridcolumn',
							text: '검교정 실시 및 계획',
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: false,
							columns: [
								{
									xtype: 'gridcolumn',
									dataIndex: 'PRE_YEAR3',
									format: 'Y-m-d',
									text: Ext.util.Format.date(new Date().getFullYear() - 1, 'Y'),
									style: 'text-align:center;',
									align: 'center',
									minWidth: 100,
									renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
										if (record.get('EXP_DATE_FLAG3') == '1') {
											newvalue = "<span style='color:red;font-weight:bold' >" + value + "</span>";
										}
										else if (record.get('PRE_YEAR3_FLAG') == '1') {
											newvalue = "<span style='color:blue;font-weight:bold' >" + value + "</span>";
										}
										else {
											newvalue = "<span style='color:black;' >" + value + "</span>";
										}

										return newvalue;
									}
								},

								{
									xtype: 'gridcolumn',
									dataIndex: 'PRE_YEAR2',
									format: 'Y-m-d',
									text: Ext.util.Format.date(new Date().getFullYear(), 'Y'),
									style: 'text-align:center;',
									align: 'center',
									minWidth: 100,
									renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
										if (record.get('EXP_DATE_FLAG2') == '1') {
											newvalue = "<span style='color:red;font-weight:bold' >" + value + "</span>";
										}
										else if (record.get('PRE_YEAR2_FLAG') == '1') {
											newvalue = "<span style='color:blue;font-weight:bold' >" + value + "</span>";
										}
										else {
											newvalue = "<span style='color:black;' >" + value + "</span>";
										}

										return newvalue;
									}
								},
								{
									xtype: 'gridcolumn',
									dataIndex: 'PRE_YEAR1',
									format: 'Y-m-d',
									text: Ext.util.Format.date(new Date().getFullYear() + 1, 'Y'),
									style: 'text-align:center;',
									align: 'center',
									minWidth: 100,
									renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
										if (record.get('EXP_DATE_FLAG1') == '1') {
											newvalue = "<span style='color:red;font-weight:bold' >" + value + "</span>";
										}
										else if (record.get('PRE_YEAR1_FLAG') == '1') {
											newvalue = "<span style='color:blue;font-weight:bold' >" + value + "</span>";
										}
										else {
											newvalue = "<span style='color:black;' >" + value + "</span>";
										}

										return newvalue;
									}
								},
							]
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'EQUIP_SYS_CD',
							text: '관리번호',
							style: 'text-align:center;',
							align: 'center',
							hidden: true
						},
						{
							xtype: 'component',
							hidden: true,
							html: '<form id="printForm_WPR161">'
								+ '<input name="FACTORY_CODE">'
								+ '<input name="IYEAR">'
								+ '<input name="EQUIP_NM">'
								+ '</form>'
						},

					]
				}
			]
		}
	]
});