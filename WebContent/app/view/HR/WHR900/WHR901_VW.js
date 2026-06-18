/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령코드 등록
 * 파  일  명 : WHR901_VW.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.06.28
 * 수정이력 
 *    1. 2019.06.28
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 인사명령코드 등록
 ***************************************************************************/

Ext.define('iPlusERP.view.HR.WHR900.WHR901_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR901_VW',

	controller: 'WHR901',
	viewModel: 'WHR901',

	layout: 'fit',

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
									fieldLabel: '사업장',
									editable: false,
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCombo_Plant}'
									}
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
			xtype: 'gridpanel',
			itemId: 'grid_01',
			title: '인사명령 코드',
			bind: {
				store: '{gridStore_01}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				overItemCls: 'row-over-color-none',
				plugins: {
					gridviewdragdrop: {
						containerScroll: true
					}
				}
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				}
			],
			tools: [
				{
					xtype: 'button',
					itemId: 'btnAdd',
					ui: 'btnCls_other2',
					text: '행추가',
					margin: '0 5 0 0'
				},
				{
					xtype: 'button',
					itemId: 'btnDelete',
					ui: 'btnCls_other2',
					text: '행삭제'
				}
			],
			columns: [
				{
					xtype: 'rownumberer',
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'DELETE_FLAG',
					text: '삭제',
				},
				{
					dataIndex: 'RCD_CODE',
					text: '명령코드',
					align: 'center',
					width: 80,
				},
				{
					dataIndex: 'RCD_NAME',
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>명령항목명',
					width: 120,
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true,
						allowBlank: false
					}
				},
				{
					dataIndex: 'STATUS_CODE',
					text: '근무상태',
					width: 100,
					editor: {
						xtype: 'combo',
						itemId: 'edit_STATUS',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE_ID',
						bind: {
							store: '{cboStore_STATUS}'
						},
						editable: false
					},
					cls: 'editColumnCls',
					renderer: 'onRenderer_STATUS',
				},
				{
					dataIndex: 'CH_ITEM',
					text: '변경항목코드',
					width: 150,
				},
				{
					dataIndex: 'CH_ITEM_NAME',
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>변경항목',
					width: 200,
					editor: {
						xtype: 'combo',
						itemId: 'edit_CH_ITEM',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE_ID',
						bind: {
							store: '{cboStore_CH_ITEM}'
						},
						editable: false
					},
					cls: 'editColumnCls',
					renderer: 'onRenderer_CH_ITEM'
				},
				{
					dataIndex: 'REL_TYPE',
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>출현Type',
					width: 100,
					editor: {
						xtype: 'combo',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE_ID',
						bind: {
							store: '{cboStore_REL_TYPE}'
						},
						editable: false
					},
					cls: 'editColumnCls',
					align: 'center',
					renderer: 'onRenderer_REL_TYPE'
				},
				{
					dataIndex: 'REL_TABLE',
					text: 'Table Name',
					width: 120,
					align: 'center',
				},
				{
					dataIndex: 'REL_TABLE_NAME',
					text: 'TABLE',
					width: 200,
					editor: {
						xtype: 'combo',
						itemId: 'edit_REL_TABLE_NAME',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE_ID',
						bind: {
							store: '{cboStore_REL_TABLE}'
						},
						editable: false
					},
					cls: 'editColumnCls',
					renderer: 'onRenderer_REL_TABLE'
				},
				{
					dataIndex: 'REL_D_CODE',
					text: 'Code_ID1',
					width: 100,
					align: 'center'
				},
				{
					dataIndex: 'REL_D_CODE_NAME',
					text: '세부코드명',
					width: 200,
					editor: {
						xtype: 'combo',
						itemId: 'edit_REL_D_CODE',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE_ID',
						bind: {
							store: '{cboStore_REL_D_CODE}'
						},
						editable: false
					},
					cls: 'editColumnCls',
					renderer: 'onRenderer_REL_D_CODE'
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'DONT_DELETE_FLAG',
					text: '변경불가',
					width: 80,
					cls: 'editColumnCls',
					listeners: {
						beforecheckchange: 'onBeforeCheckChange'
					}
				}
			],
		}
	]

});