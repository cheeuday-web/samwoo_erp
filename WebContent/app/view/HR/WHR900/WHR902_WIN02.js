/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령처리 팝업2
 * 파  일  명 : WHR902_WIN02.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.19
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 인사명령처리 팝업2 view
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR900.WHR902_WIN02', {
	extend: 'Ext.window.Window',
	xtype: 'WHR902_WIN02',

	controller: 'WHR902_WIN02',
	viewModel: 'WHR902_WIN02',

	title: '두번째팝업',

	width: 400,
	height: 200,
	scrollable: true,

	layout: {
		type: 'vbox',
		align: 'stretch'
	},


	items: [
		{
			xtype: 'fieldset',
			flex: 1,
			height: 120,
			margin: '2 2 2 2',
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			items: [
				{
					xtype: 'fieldcontainer',
					flex: 1,
					margin: 0,
					layout: {
						type: 'vbox',
						align: 'stretch',
						padding: '0 0 0 0'
					},
					items: [
						{
							xtype: 'numberfield',
							name: 'nf_RCD_NAME',
							itemId: 'nf_RCD_NAME',
							fieldLabel: '변경 후',
							decimalPrecision: 0,
							minValue: 0,
							allowBlank: false,
							enableKeyEvents: true
						},
						{
							xtype: 'datefield',
							name: 'df_RCD_NAME',
							itemId: 'df_RCD_NAME',
							fieldLabel: '변경 후',
							format: 'Y-m-d',
							allowBlank: false,
							hidden: true
						}
					]
				}
			]
		}
	],
	bbar: [
		'->',
		{
			xtype: 'button',
			itemId: 'onSave',
			text: '반영',
			ui: 'btnCls_other2'
		}
	]
});