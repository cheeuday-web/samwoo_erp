Ext.define('iPlusERP.view.CO.WCO100.WCO103_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WCO103_VW',
	requires: [
		'iPlusERP.controller.CO.WCO100.WCO103_CT',
		'iPlusERP.store.CO.WCO100.WCO103_ST'
	],
	controller: 'WCO103_CT',
	viewModel: {
		type: 'WCO103_ST'
	},
	dockedItems: [
		{
			xtype: 'commonToolbar2',
		}
	],
	layout: 'fit',
	items: [
		{
			xtype: 'gridpanel',
			bind: {
				store: '{store_01}'
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				},
				{
					ptype: 'gridexporter'
				}
			],
			tbar: [
				{
					xtype: 'displayfield',
					value: '<i class="fas fa-info-circle"></i> ' + replaceLocale('"안전재고 미달시 팝업 보이기" 체크한 창고는 전체 재고량이 안전재고에 미달되는 품목정보를 자동으로 알려줍니다.'),
					fieldStyle: 'color:red'
				},
				'->',
				{
					xtype: 'button',
					itemId: 'onBtnNew',
					text: '행추가',
					ui: 'btnCls_other2'
				},
				{
					xtype: 'button',
					itemId: 'onBtnDelete',
					text: '행삭제',
					ui: 'btnCls_other2'
				}
			],
			columns: [
				{
					xtype: 'rownumberer',
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('선택'),
					align: 'center',
					headerCheckbox: true,
					sortable: false,
					menuDisabled: true,
					width: 40,
					dataIndex: 'DELETE',
					renderer: function (value, meta, record) {
						if (!record.get('DONT_DELETE_FLAG')) {
							var cssPrefix = Ext.baseCSSPrefix,
								cls = cssPrefix + 'grid-checkcolumn';
							if (value) {
								cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
							}
							return '<div class="' + cls + '"></div>';
						}
					},
					listeners: {
						beforecheckchange: 'onbeforecheckchange',
						headercheckchange: 'onHeaderCheckChange'
					}
				},
				{
					text: '창고코드',
					width: 70,
					style: 'text-align:center;',
					align: 'center',
					menuDisabled: true,
					dataIndex: 'WAREHOUSE_CODE'
				},
				{
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>창고명',
					width: 200,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'WAREHOUSE_NAME',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>창고구분',
					dataIndex: 'TYPE_FLAG',
					style: 'text-align:center;',
					align: 'left',
					width: 100,
					sortable: false,
					menuDisabled: true,
					editor: {
						xtype: 'combo',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE_ID',
						editable: false,
						allowBlank: false,
						bind: {
							store: '{storeCombo_01}'
						}
					},
					renderer: 'onRenderer_01'
				},
				{
					text: '거래처명',
					width: 150,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'CUSTOMER_NAME',
					editor: {
						xtype: 'textfield',
						//						editable: false,
						enableKeyEvents: true,
						triggers: {
							search: {
								cls: 'x-form-search-trigger',
								handler: 'onOpenWindow_Grid'
							},
							clear: {
								cls: 'x-form-clear-trigger',
								hidden: true,
								handler: 'onClearTrigger_Grid'
							}
						},

						listeners: {
							change: function (field) {
								var value = field.getValue();

								if (value.length > 0) {
									field.getTrigger('search').hide();
									field.getTrigger('clear').show();
								} else {
									field.getTrigger('search').show();
									field.getTrigger('clear').hide();
								}
							}
						}
					}
				},
				{
					xtype: 'checkcolumn',
					text: '삭제<br>불가',
					width: 50,
					style: 'text-align:center;',
					sortable: false,
					stopSelection: true,
					menuDisabled: true,
					disabled: true,
					dataIndex: 'DONT_DELETE_FLAG'
				},
				{
					xtype: 'checkcolumn',
					text: '불용<br>창고',
					width: 50,
					style: 'text-align:center;',
					sortable: false,
					stopSelection: true,
					menuDisabled: true,
					dataIndex: 'NOT_USE_FLAG',
					listeners: {
						beforecheckchange: 'onbeforecheckchange'
					}
				},
				{
					xtype: 'checkcolumn',
					text: '현재고<br>표시포함',
					width: 70,
					style: 'text-align:center;',
					sortable: false,
					stopSelection: true,
					menuDisabled: true,
					dataIndex: 'NOW_QTY_FLAG',
					listeners: {
						beforecheckchange: 'onbeforecheckchange'
					}
				},
				{
					xtype: 'checkcolumn',
					text: '수불<br>처리',
					width: 50,
					style: 'text-align:center;',
					sortable: false,
					stopSelection: true,
					menuDisabled: true,
					dataIndex: 'SUBUL_FLAG',
					listeners: {
						beforecheckchange: 'onbeforecheckchange'
					}
				},
				{
					xtype: 'checkcolumn',
					text: '안전재고<br>미달시팝업',
					width: 90,
					style: 'text-align:center;',
					sortable: false,
					stopSelection: true,
					menuDisabled: true,
					dataIndex: 'SAFE_INVOICE_CALL_FLAG',
					renderer: function (value, meta, record) {
						if (record.get('TYPE_FLAG') == '3') {
							var cssPrefix = Ext.baseCSSPrefix,
								cls = cssPrefix + 'grid-checkcolumn';
							if (value) {
								cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
							}
							return '<div class="' + cls + '"></div>';
						}
					},
					listeners: {
						beforecheckchange: 'onbeforecheckchange'
					}
				},
				{
					xtype: 'checkcolumn',
					text: '재고현황<br>디폴트선택',
					width: 90,
					style: 'text-align:center;',
					sortable: false,
					stopSelection: true,
					menuDisabled: true,
					dataIndex: 'DEFAULT_CHK',
					listeners: {
						beforecheckchange: 'onbeforecheckchange'
					}
				},
				{
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>사업장',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'PLANT_CODE',
					editor: {
						xtype: 'combo',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE_ID',
						forceSelection: true,
						editable: false,
						bind: {
							store: '{storeCombo_02}'
						}
					},
					renderer: 'onRenderer_02'
				},
				{
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>담당자',
					width: 80,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'CHARGER_NAME',
					editor: {
						xtype: 'textfield',
						editable: false,
						triggers: {
							search: {
								cls: 'x-form-search-trigger',
								handler: 'onOpenWindow'
							}
						}
					}
				},
				{
					text: '담당부서',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'CHARGER_DEPT_NAME'
				},
				{
					text: '전화번호',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'TELEPHONE_NO',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: '팩스번호',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'FACSIMILIE_NO',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: '주소',
					width: 200,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'ADDRESS',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: '비고',
					width: 200,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'ETC',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				}
			]
		}
	]
});