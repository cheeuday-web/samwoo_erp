/***************************************************************************
 * 프로그램명 : 기준정보>시스템관리>사용자등록 
 * 파  일  명 : FrmST109_VW.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.11.20
 * 수정이력 
 *    1. 2018.11.20
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 사용자를 등록하는 view
 ***************************************************************************/

Ext.define('iPlusERP.view.CO.WCO300.FrmST109_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'FrmST109_VW',	
	title: '로그인 사용자 등록',
	controller: 'FrmST109_CT',
	viewModel: {
		type: 'FrmST109_ST',
		data: {
			MODULE_ID: 'A0000', // 프로그램 모듈 최상부모코드
			FORM_ID: 'FrmST109_VW'	// 프로그램 화면명
		}
    },
	dockedItems: [
		{
			xtype: 'commonToolbar4',
            listeners: {
                boxready: 'onBoxReady_ToolBar'
            }
		}
	],	
	layout: {
		type: 'hbox',
		align: 'stretch'
	},
	items: [
		{
			xtype: 'gridpanel',
			itemId: 'grid_01',
			excelTitle: replaceLocale('사용자 검색'),
    		flex : 1,
			margin: '0 1 0 0',
			//cls: 'collapsedCls2',
			bind: {
				store: '{store_01}'
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				},
				{
					ptype: 'gridexporter' // 엑셀 플러그인
				}
			],
			tbar: [
				{
					xtype: 'textfield',		
					itemId: 'searchField',
					emptyText: replaceLocale('통합검색'),
					inputType: 'search',                          
					enableKeyEvents: true
				},
				{
					xtype: 'checkboxfield',
					itemId: 'cbfF_IN_101_01',
					margin: '0 10',
					boxLabel: replaceLocale('내부'),
					labelAlign: 'right',
					value: true
				},
				{
					xtype: 'checkboxfield',
					itemId: 'cbfF_IN_101_02',
					labelAlign: 'right',
					boxLabel: replaceLocale('외부'),
					value: false
				}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
                	xtype: 'checkcolumn',
                    text: replaceLocale('사용') + '<br>' + replaceLocale('여부'),
					align: 'center',
					dataIndex: 'USERMAN'
                },
				{
					align: 'center',
					text : replaceLocale('사용자ID'),
					dataIndex: 'EMPLOYEE_NO'
				},
				{
					text : replaceLocale('사용자명'),
					width: 200,
					dataIndex: 'BASE_NAME'
				},
				{
					align: 'center',
					text : replaceLocale('로그인ID'),
					dataIndex: 'LOGIN_ID',
					// editor: {
					// 	xtype: 'textfield',
					// 	selectOnFocus: true
					// }
				},
				{
					align: 'center',
					text : replaceLocale('비밀번호'),
					inputType: 'password',
					dataIndex: 'PASSWORD',
					renderer: function(){
						var pwdVal = "****";
						return pwdVal;						
					}
				},
				{ 
					xtype: 'actioncolumn',
		            text: replaceLocale('비밀번호') + '<br>' + replaceLocale('초기화'),
					width: 75, 
					align: 'center',  
                    items: [
                    	{	
                    		iconCls: 'x-fas fa-sync',
	                        handler: 'onResetPWD'
                    	}
                    ]
				},
				{
					align: 'center',
					width: 150,
					text: replaceLocale('최근비밀번호') + '<br>' + replaceLocale('변경일'),
					dataIndex: 'PWCHANGE_DATE'
				}
			]
		}
	]
});