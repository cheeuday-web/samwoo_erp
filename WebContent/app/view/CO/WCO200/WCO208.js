Ext.define('iPlusERP.view.CO.WCO200.WCO208', {
    extend: 'Ext.Panel',
    xtype: 'WCO208',
	title: '매출현황',
	
//	controller: 'WCO208',
	
    // viewModel: {
	// 	type: 'WCO208'
	// },
	
	layout: 'fit',

	dockedItems: [
		{
			xtype: 'toolbar',
			docked: 'top',
			items: [
				{
					xtype: 'depthComponent'
				},
				'->',
				{
					xtype: 'button',
					text: replaceLocale('조회'),
					iconCls: 'x-fas fa-search',
					ui: 'default-small'
				},
				{
					xtype: 'button',
					text: replaceLocale('저장'),
					iconCls: 'x-fas fa-save',
					ui: 'default-small'
				},
				{
					xtype: 'closeButton',
				}
			]
		}
	],

	items: [
		{
			xtype: 'grid',
			tbar: [
				{
					xtype: 'fieldset',
					width: '100%',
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
						},
					},
					items: [
						{
							xtype: 'fieldcontainer',
							items: [
								{
									xtype: 'fieldcontainer',
									fieldLabel: '대금청구일자',
									combineErrors: true,
									msgTarget: 'side',
									layout: 'hbox',
									defaults: {
										flex: 1,
										hideLabel: true,
										margin: '0 5 0 0'
									},
									items: [
										{
											xtype: 'datefield',
											value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
											itemId: 'RPT_FORM_DATE',
										},
										{
											xtype: 'datefield',
											padding: '0 0 0 10',
											itemId: 'RPT_TO_DATE',
											value: new Date()
										},										
									]
								},
								{
									xtype: 'textfield',
									fieldLabel: '오더번호',
								},
								{
									xtype: 'combo',
									fieldLabel: '지역',
								},
							]
						},
						{
							xtype: 'fieldcontainer',
							items: [
								{
									xtype: 'fieldcontainer',
									fieldLabel: replaceLocale('파트너'),
									combineErrors: true,
									msgTarget: 'side',
									layout: 'hbox',
									defaults: {
										flex: 1,
										hideLabel: true,
										margin: '0 5 0 0'
									},
									items: [
										{
											xtype: 'textfield',
											fieldLabel: replaceLocale('파트너'),
											triggers: {
												search: {
												}
											},
										},										
									]
								},
								{
									xtype: 'textfield',
									fieldLabel: '대금청구문서번호',
								},
							]
						},
						{
							xtype: 'checkboxfield',
							boxLabel: 'My Partner',											
							margin: '0 20 0 10',
							inputValue: '1'		
						}
					]
				}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
				{	
					text: '대금청구문서번호(송장)',
				},
				{
					text: '영업그룹코드',
				},
				{
					text: '영업그룹',
				},
				{
					text: '업체코드',
				},
				{
					text: '업체명'
				},
				{
					text: '대금청구일'
				},
				{
					text: '수금예정일',
				},
				{
					text: '오더타입코드',
				},
				{
					text: '오더타입',
				},
				{
					text: '매출타입코드',
				},
				{
					text: '매출타입',
				},
				{
					text: '유출경로코드',
				},
				{
					text: '유통경로',
				},
				{
					text: replaceLocale('통화'),
				},
				{
					text: '매출액',
				},
				{
					text: '로컬통화',
				},
				{
					text: '매출액(로컬)',
				},
				{
					text: '환율(로컬)',
				},
				{
					text: '통화(USD)',
				},
				{
					text: '매출액(USD)',
				},
				{
					text: '환율(USD)',
				},
				{
					text: '납품문서번호',
				},
				{
					text: '영업오더번호',
				},
				{
					text: '전표생성일',
				},
				{
					text: '지급조건코드',
				},
				{
					text: '지급조건',
				},
				{
					text: '담당자사번',
				},
				{
					text: replaceLocale('담당자명'),
				},
				{
					text: '연체여부',
				},
				{
					text: '미수금',
				},
				{
					text: '입금예쩡일',
				},
				{
					text: '미수금사유',
				},
			]
		}
	]
});
