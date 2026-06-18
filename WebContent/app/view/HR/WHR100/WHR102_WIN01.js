/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 부서등록 > 부서 생성 win창
 * 파  일  명 : WHR102_WIN01
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.17
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 부서 생성 win창 view
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR100.WHR102_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WHR102_WIN01',

	controller: 'WHR102_WIN01',
	viewModel: 'WHR102_WIN01',

	title: '부서생성',

	width: 450,
	height: 250,

	layout: 'fit',

	items: [
		{
			xtype: 'form',
			itemId: 'form',
			bodyPadding: 5,
			items: [
				{
					xtype: 'fieldcontainer',
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'textfield',
							itemId: 'tf_01',
							margin: '0 5 0 0',
							fieldLabel: '회 사 명',
							readOnlyCls: 'fieldReadOnlyCls',
							value: gCompanyName,
							readOnly: true,
							flex: 2
						},
						{
							xtype: 'fieldcontainer',
							flex: 1
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					// itemId: 'fieldcontainer_02',
					itemId: 'fieldcontainer_02',
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'textfield',
							itemId: 'tf_02',
							margin: '0 5 0 0',
							fieldLabel: '상위부서',
							readOnlyCls: 'fieldReadOnlyCls',
							readOnly: true,
							flex: 2
						},
						{
							xtype: 'textfield',
							itemId: 'tf_03',
							readOnlyCls: 'fieldReadOnlyCls',
							readOnly: true,
							flex: 1
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'textfield',
							itemId: 'tf_04',
							margin: '0 5 0 0',
							beforeLabelTextTpl: [
								'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
							],
							fieldLabel: '부 서 명',
							allowBlank: false,
							cls: 'fielsetF003_02',
							flex: 2,
						},
						{
							xtype: 'textfield',
							itemId: 'tf_05',
							readOnlyCls: 'fieldReadOnlyCls',
							readOnly: true,
							flex: 1,
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					hidden: true,
					items: [
						{
							xtype: 'textfield',
							id: 'baseNameWHR102_WIN01',
							itemId: 'tf_06',
							margin: '0 20 0 0',
							fieldLabel: '부 서 장',
							readOnlyCls: 'fieldReadOnlyCls',
							readOnly: true,
							// listeners: {
							// 	render: 'onrender'
							// }
						},
						{
							xtype: 'textfield',
							itemId: 'tf_07',
							fieldLabel: '연동코드',
							cls: 'fielsetF003_02'
						}
					]
				},
				{
					xtype: 'displayfield',
					fieldLabel: '<i class="fa fa-exclamation-circle" aria-hidden="true"></i> 부서장이 타부서의 인원으로 설정되면 동작하지 않으니 <br>부서인원으로 설정하세요.',
					margin: '0 0 0 5',
					hidden: true,
					cls: 'displayfiedCustom4'
				},
				{
					xtype: 'textfield',
					itemId: 'tf_08',
					hidden: true
				},
				{
					xtype: 'textfield',
					id: 'employeeNoWHR102_WIN01',
					itemId: 'tf_09',
					hidden: true
				},
				{
					xtype: 'fieldcontainer',
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'combo',
							itemId: 'tf_10',
							itemId: 'tf_10',
							margin: '0 5 0 0',
							fieldLabel: '원가구분',
							readOnlyCls: 'fieldReadOnlyCls',
							editable: false,
							queryMode: 'local',
							displayField: 'CODE_NAME',
							valueField: 'CODE_ID',
							bind: {
								store: '{store_01}'
							},
							flex: 2,
						},
						{
							xtype: 'fieldcontainer',
							flex: 1,
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'checkboxfield',
							itemId: 'tf_11',
							fieldLabel: '영업실적관리',
							flex: 1
						},
						{
							xtype: 'fieldcontainer',
							flex: 1,
						}
					]
				}
			]
		}
	],
	bbar: {
		ui: 'footer',
		items: [
			'->',
			{
				xtype: 'button',
				itemId: 'btn_Apply',
				text: replaceLocale('저장')
			},
			{
				xtype: 'button',
				text: replaceLocale('닫기'),
				ui: 'btnCls_other5',
				listeners: {
					click: function (btn) {
						btn.up('window').close();
					}
				}
			}
		]
	}
});