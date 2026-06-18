/***************************************************************************
 * 프로그램명 : 생산관리>기초정보>불량항목등록 
 * 파  일  명 : WPR106_WIN01.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.10.08
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 불량항목을 등록하는 Window View
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR106_WIN01', {
	extend: 'Ext.window.Window',				
	xtype: 'WPR106_WIN01',						
	title: '작업자 선택',
    width: 600,									
	height: 800,								
	padding: '0 0 0 0',							
	layout: 'fit',								
	modal: true,								
	resizable: false,							
	maximizable: true, 							
	monitorResize: true,						
	scrollable: true,							
	controller: 'WPR106_WIN01_CT',
    viewModel: {
        type: 'WPR106_WIN01_ST'
    },
	items: [
		{ 
			xtype: 'grid',
			itemId: 'grid_01',
			flex: 1,
			bind: {
				store: '{store_01}'					// store_01를 bind 
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',	// grid 데이터가 비어 있을때 emptyText 출력
				stripeRows: true,
				enableTextSelection: false,						// grid 변경사항 적용하지 않음
				getRowClass: function (record) {				 //멀티라인
					return 'multilineGridCls';
				}
			},
			tools: [										// grid 상단 생성
				{
					xtype: 'fieldcontainer',		
					layout: 'hbox',							//fieldcontainer 가로
					margin: '0 0 1 0',						// 안쪽위치 아래로 1 지정
					items: [
						{
							xtype: 'textfield',
							itemId: 'tf_Search', 			//textfield itemId
							fieldLabel: '검색어',
							labelAlign: 'right',			// 위치 오른쪽
							labelSeparator: '',				// textfield ; 제거
							labelWidth: 80,					// 라벨길이 80
							width: 300,	                    // 위치 300        
                            enableKeyEvents: true,			// textfield 키 이벤트 활성화						
							triggers: {
	                            clear: {
	                                cls: 'x-form-clear-trigger',
	                                handler: 'onClearTriggerClick', 
	                                hidden: true
	                            }
	                        },
							listeners: {
	                            render: function(field) {
	                                this.searchField = field;
	                            }
							}
						}
					]
				}
			],
			columns: [
				{ 
					xtype: 'rownumberer',				//숫자
					width: 50,							//길이 50
					menuDisabled: true,					// 각 열을 설정
					sortable: false						// 정렬 기능 비활성화
				},
				{
					text: '부서코드',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,					// 각 열을 설정
					sortable: false,					// 정렬 기능 비활성화
					dataIndex: 'PROD_DEPT_CODE',
				},
				{
					text: '부서',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,					// 각 열을 설정
					sortable: false,					// 정렬 기능 비활성화
					dataIndex: 'PROD_DEPT_NAME',
				},
				{
					text: '작업자',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,					// 각 열을 설정
					sortable: false,					// 정렬 기능 비활성화
					dataIndex: 'WORKER_NAME'
				}
			],
			listeners: {
				itemdblclick: 'onItemdblclick'
			}
		}
	]
});