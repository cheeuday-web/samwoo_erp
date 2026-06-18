/***************************************************************************
 * 프로그램명 : 품질관리>HACCP>사업장권한설정
 * 파  일  명 : FrmST111_VW.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.12.28
 * 수정이력 
 *    1. 2018.12.28
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 사업장권한설정 view
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.FrmST111_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'FrmST111_VW',	
	controller: 'FrmST111_CT',
	viewModel: {
		type: 'FrmST111_ST'
    },
    dockedItems: [
		{
			xtype: 'commonToolbar4',
			baseParams: {
				MODULE_ID: 'A0000', // 프로그램 모듈 최상부모코드
				FORM_ID: 'FrmST111_VW'	// 프로그램 화면명
			}
		}
	],	
	layout: {
		type: 'border',
		align: 'stretch'
	},
	items: [
		{
			xtype: 'gridpanel',
			itemId: 'grid_01',
			excelTitle: '사용자 목록',
			title: '사용자 목록',
    		region: 'west',
    		width: 550,
			margin: '0 1 0 0',
			cls: 'collapsedCls2',
			columnLines: false,
			bind: {
				store: '{store_01}'
			},
			viewConfig: {
				emptyText: '<center>사용자가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true,
				getRowClass: function (record) {
					return 'boldText2';
				}
			},
			/*listeners: {
				itemclick: 'onItemClick'
			},*/
			plugins: [
				{
					ptype: 'gridexporter' // 엑셀 플러그인
				}
			],
			tbar: [
				{
            		xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							itemId: 'searchField',
                            fieldLabel: '통합검색',
                            labelSeparator: '',
                            labelWidth: 60,		                            
                            enableKeyEvents: true,
							
							triggers: {
	                            clear: {	// handler이름
	                                cls: 'x-form-clear-trigger',
	                                handler: 'onClearTriggerClick',
	                                hidden: true
	                            }
	                        },
	                        
							listeners: {
				                buffer: 250,
								change: 'onChange'
							}
						}
					]
            	}
			],
			columns: [
				{
					xtype: 'rownumberer',
					sortable: false,
					menuDisabled: true
				},
            	{
	            	xtype: 'checkcolumn',
	                text: '사업장<br>복사',
					align: 'center',
					sortable: false,
					menuDisabled: true,
					width: 60,
					dataIndex: 'SELECT'
              	},
				{
					text: '사진',
					style: 'text-align:center;',
					align: 'center',
					width: 50,
					menuDisabled: true,
					sortable: false,
					//dataIndex: 'EMP_IMAGE',
					exportRenderer: true, 
					renderer: 'onrendererPictuerColumn'
					/*renderer: function(value, meta, rec) {
						var imageGubun = rec.get('EMP_IMAGE_GUBUN');
						var empNo = rec.get('EMPLOYEE_NO').trim();
						
						var date = new Date();
						var dateMsec = date.getTime();
						
						value = '<img class="setUserImage" src="'+ Ext.manifest.ftpUrl + empNo + '?' + dateMsec + '" width="40" height="40" onError=this.src="resources/images/user.png" />';
						return value;
					}*/
				},
				{
					text: '사원번호',
					style: 'text-align:center;',
					align: 'center',
					width: 70,
					menuDisabled: true,
					sortable: false,
					dataIndex: 'EMPLOYEE_NO'
				},
				{
					text: replaceLocale('이름'),
					style: 'text-align:center;',
					align: 'left',
					width: 150,
					menuDisabled: true,
					sortable: false,
					dataIndex: 'FULL_NAME',
					exportRenderer: true, 
					renderer: 'onRenderer'
				},
				{
					text: '소속사업장',
					style: 'text-align:center;',
					align: 'left',
					width: 150,
					menuDisabled: true,
					sortable: false,
					dataIndex: 'ON_PLANT_NAME'
				}
			]
		},
		{
    		xtype: 'gridpanel',
    		itemId: 'grid_02',
    		excelTitle: '사업장권한 리스트',
    		region: 'center',
			flex: 1,
			margin: '0 1 0 0',
			columnLines: true,
			bind: {
				store: '{store_02}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true
			},
			plugins: [
				{
					ptype: 'gridexporter' // 엑셀 플러그인
				}
			],
			tbar: [
				{
					xtype: 'button',
					text: '사업장권한복사',
					iconCls: 'x-fa fa-clone',
					margin: '0 0 0 5',
					ui: 'default-small',
					handler: 'onBtn_CopyAuth'
				}
			],
			columns: [
				{
					xtype: 'rownumberer',
					sortable: false,
					menuDisabled: true
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'SELECT2',
					text: replaceLocale('선택'), 
					width: 50,
					style: 'text-align:center;',
					align: 'center',
					menuDisabled: true,
					sortable: false,
					headerCheckbox: true
				},
				{
					text: '사업장', 
					dataIndex: 'FACTORY_NAME',
					width: 150,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false
					
				}
			]
        }
	]
});