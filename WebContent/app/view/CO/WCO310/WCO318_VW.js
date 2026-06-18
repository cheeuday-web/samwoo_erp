/***************************************************************************
 * 프로그램명 : 구매자재>기초정보>거래처별 구매단가 등록 
 * 파  일  명 : WCO318_VW.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.05
 * 수정이력 
 *    1. 2019.04.05
 *       - 수정자   : 박선희
 *       - 수정내역 :  
 *    1. 2019.10.17
 *       - 수정자   : 김창영
 *       - 수정내역 : 구매/각오단가 등록 form 삭제, grid 행추가, 삭제 추가    

 * 설      명 : 거래처별 구매단가를 등록하는 view
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO310.WCO318_VW', {			//WCO318 view 정의
	extend: 'Ext.panel.Panel',						
	xtype: 'WCO318_VW',										//view xtype WCO318_VW
	requires: [
		'iPlusERP.controller.CO.WCO310.WCO318_CT',			//'iPlusERP.controller.CO.WCO310.WCO318_CT' CT 필요
		'iPlusERP.store.CO.WCO310.WCO318_ST'				//'iPlusERP.store.CO.WCO310.WCO318_ST' ST 필요
	],
	controller: 'WCO318_CT',								//controller alias : WCO315_CT
	viewModel: {
		type: 'WCO318_ST'									//viewModel alias : WCO315_ST
    },
    layout: {
        type: 'vbox',										//layout 세로
        align: 'stretch'									//수평방향에서 화면펴준다
    },
    dockedItems: [
    	{
			xtype: 'commonToolbar4',						//공통 버튼
			baseParams: {
				MODULE_ID: 'D0000',
				FORM_ID: 'WCO318_VW'
			}
		},
        {
            xtype: 'toolbar',								// 버튼 위치 설정
            dock: 'top',									// 버튼 위치 top
            padding: 10,
            items: [
                {
                    xtype: 'fieldset',
                    flex: 1,
                    margin: 0,
                    collapsible: true,						//panel 접고 펼치는 기능
                    title: '',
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
                            hideLabel: true,					//라벨을 숨김
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0'			//안쪽 위치
                            },
                            items: [
                            	{
                                    xtype: 'textfield',
                                    margin: '0 5 0 0',
                                    itemId :'txtSearchCustomerCode',
                                    fieldLabel: '통합검색',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 65,
									enableKeyEvents: true
                                },
                                {
		                            xtype: 'combobox',						//combo
		                            itemId: 'cboSearchDeleteFlag',			//combobox의 itemId
		                            margin: '0 5 0 0',
		                            fieldLabel: '사용여부',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 60,
									queryMode: 'local',						//date load할 위치
									displayField: 'CODE_NAME_FULL',			//화면에 출력
									valueField: 'CODE_ID2',					//출력되는 value
									bind: {
										store: '{cboStore_DeleteFlag}'		//store bind
									},
									value: '0',
									editable: false
		                        }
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
            layout: 'border',
            title: '',
            items: [
                {
                    xtype: 'gridpanel',
                    excelTitle: '거래처',
                    itemId : 'gridCustInfor',
                    region: 'west',
                    width: 360,
                    minWidth: 360,
                    bind :{
                    	store : 'storeCustInfor'
                    },
                    stateful: true,
        	        split: true,
        			viewConfig: {
        				emptyText: '<center>데이터가 없습니다.</center>',
        				stripeRows: true,
        				enableTextSelection: true,
        				getRowClass: function (record) {			//css 클래스 행에 적용
        					return (record.get('DELETE_FLAG') == '0') ? '' : 'boldText3';	
        				}			//레코드에 DELETE_FALG가 0이면 '', 아니면 boldText3을 반환
        			},
                    columns: [
                        {
                            xtype: 'rownumberer',
                            style: 'text-align:center;',
                            align: 'center',
                            width : 60,
                            text: ''
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            style: 'text-align:center;',
                            width: 100,
                            dataIndex: 'CUSTOMER_CODE',
                            text: '거래처코드'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 150,
                            dataIndex: 'CUSTOMER_NAME',
                            text: '거래처명'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            dataIndex: 'BUSINESS_NO',
                            text: '사업자번호'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            dataIndex: 'CUSTOMER_NAME_ABBR',
                            text: '거래처약어'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            dataIndex: 'CUSTOMER_NAME_ENG',
                            text: '거래처영문명'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            dataIndex: 'PRESIDENT_NAME',
                            text: '대표자한글명'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            dataIndex: 'PRESIDENT_NAME_ENG',
                            text: '대표자영문명'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            align: 'center',
                            dataIndex: 'ESTABLISHMENT_DATE',
                            text: '설립일'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            dataIndex: 'JURID_NO',
                            text: '법인번호(주민번호)'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            dataIndex: 'BUSINESS_STATUS_1',
                            text: '업태'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            dataIndex: 'BUSINESS_ITEM_1',
                            text: '종목'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 100,
                            dataIndex: 'POST_CODE',
                            text: '우편번호'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 150,
                            dataIndex: 'ADDRESS',
                            text: '주소한글'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 150,
                            dataIndex: 'ADDRESS_ENG',
                            text: '주소영문'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            dataIndex: 'TELEPHONE_NO',
                            text: '대표전화번호'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            dataIndex: 'FACSIMILE_NO',
                            text: '팩스번호'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            dataIndex: 'HOMEPAGE',
                            width: 120,
                            text: '홈페이지'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 120,
                            dataIndex: 'EMAIL_ADDRESS',
                            text: '대표E-MAIL'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 90,
                            text: '국가명'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 90,
                            dataIndex: 'CHARGE_EMP_NAME',
                            text: '주담당자'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 90,
                            dataIndex: 'CHARGE_DEPT_NAME',
                            text: '담당부서'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            text: '인증계약체결'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',                    
                            dataIndex: 'string',
                            width: 90,
                        	header: '<div>매입처평가</div><div>적용여부</div>',  //header 영역으로 구분
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            dataIndex: 'string',
                            width: 110,
                            text: '매입처평가그룹'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            text: '세금계산서발행방법',
                            columns: [
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    dataIndex: 'string',
                                    width: 60,
                                	header: '<div>세액포함</div><div>여부</div>',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    dataIndex: 'string',
                                    text: '발행방법'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    align: 'end',
                                    dataIndex: 'string',
                                    text: '원미만계산'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    align: 'end',
                                    dataIndex: 'string',
                                    text: '세율'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    dataIndex: 'string',
                                    text: '계산서종류'
                                },
                                {
                                    xtype: 'datecolumn',
                                    style: 'text-align:center;',
                                    align: 'center',
                                    dataIndex: 'string',
                                    text: '마감일'
                                }
                            ]
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            dataIndex: 'AGG_CUSTOMER_NAME',
                            width: 100,
                            text: '집계거래처'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            dataIndex: 'string',
                            width: 70,
                            text: '신용등급'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            dataIndex: 'string',
                            text: '인도조건'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 70,
                            dataIndex: 'string',
                            text: '지불조건'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 70,
                            dataIndex: 'string',
                            text: '도착항'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 150,
                            dataIndex: 'string',
                            text: '비고란'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 70,
                            dataIndex: 'string',
                            text: '등록자'
                        },
                        {
                            xtype: 'datecolumn',
                            style: 'text-align:center;',
                            width: 100,
                            align: 'center',
                            dataIndex: 'string',
                            text: '등록일시'
                        }
                    ],
//                    bbar : {
//                    		xtype : 'pagingtoolbar',
//                    		bind :{
//                            	store : 'storeCustInfor'
//                            },
//                    		displayInfo : true,
//                    		//displayMsg : '{0}/{1} Total - {2}',
//                    		emptyMsg : 'No Data'
//                    }
                },
                {
                    xtype: 'panel',
                    flex: 1,
                    region: 'center',
                    activeTab: 0,
        			deferredRender: false,
                    scrollable: true,
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'tabpanel',
                            flex: 1,
                            scrollable: true,
                            collapsed: false,
                            collapsible: false,
                            activeTab: 0,
                            deferredRender: false, // 엑셀 export 위해 
                            items: [
                                {
                                    xtype: 'form',
                                    itemId: 'form_Unit_Purchase',
                                    flex: 1,
                                    minWidth: 1320,
                                    padding: 10,
                                    title: '구매단가',
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch'
                                    },
                                    trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
                                    items: [
                                        {
                                            xtype: 'gridpanel',
                                            excelTitle: '구매단가',
                                            itemId: 'grid_Unit_Purchase',
                                            flex: 1,
                                            scrollable: false,
                                            margin: '0 10 0 0',
                                            padding: 0,
                                            title: '',
                                            bind: {
                                				store: '{gridStore_Unit_Purchase}'
                                			},      
                                			viewConfig: {
                                				emptyText: '<center>데이터가 없습니다.</center>',
                                				stripeRows: true,
                                				enableTextSelection: true
                                			},
                                			plugins: [
                                				{
                                					ptype: 'cellediting',
                                					clicksToEdit: 1
                                				},
                                				{
                                					ptype: 'gridexporter' // 플러그인 필수
                                				}
                                			],
                                			 dockedItems: [
                                                 {
                                                     xtype: 'toolbar',
                                                     dock: 'top',
                                                     margin: 0,
                                                     padding: '10 0 10 0',
                                                     items: [
                                                         {
                                                             xtype: 'button',
                                                             itemId: 'onBtn_New',
                                                             margin: '0 1 0 0',
                                                             ui: 'default-small',
                                                             text: '행추가'
                                                         },
                                                         {
                                                             xtype: 'button',
                                                             itemId: 'onBtn_Delete',
                                                             margin: '0 10 0 0',
                                                             ui: 'default-small',
                                                             text: '행삭제'
                                                         },
                                                         {
                                         					xtype: 'button',
                                         					itemId: 'onBtn_AddMaterial',
                                         					text: '품목 추가',
                                         					ui: 'default-small'
                                         				},
                                                     ]
                                                 }
                                             ],
                                            columns: [
                                                {
                                                    xtype: 'rownumberer',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    align: 'center',
                                                    dataIndex: 'string',
                                                    text: ''
                                                },
                                                {
                                                    xtype: 'checkcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 47,
                                                    defaultWidth: 70,
                                                    dataIndex: 'DEFAULT_CUST',
                                                    text: '기본'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 75,
                                                    defaultWidth: 70,
                                                    dataIndex: 'MATERIAL_CODE',
                                                    text: '품목코드'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'left',
                                                    style: 'text-align:center;',
                                                    width: 123,
                                                    dataIndex: 'MATERIAL_NAME',
                                                    itemId: 'MATERIAL_NAME',
                                                    allowblank: true,
                                                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>품목명',
                                                    editor: {
                        								xtype: 'textfield',
                        								editable: false,
                        								selectOnFocus: true,
                        								triggers: {
                        									search: {							//grid 컬럼에 search 버튼 생성
                        										cls: 'x-form-search-trigger',				
                        							            handler: 'onOpenWindow_Grid'	//search 버튼 클릭시 함수 호출
                        							        },
                        							        clear: {							//grid컬럼에 clear 버튼 생성
                        		                                cls: 'x-form-clear-trigger',
                        		                                hidden: true,					//clear 버튼 숨김
                        				                        hideOnReadOnly: false,
                        		                                handler: 'onClearTrigger'		//clear 버튼 클릭시 함수 호출
                        		                            }
                        		                        }
                        							}
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 75,
                                                    allowblank: true,
                                                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>원자재 구매',
                                                    columns: [
                                                        {
                                                            xtype: 'numbercolumn',
                                                            align: 'end',
                                                            style: 'text-align:center;',
                                                            defaultWidth: 65,
                                                            dataIndex: 'INPUT_UPRICE',
                                                            format: '0.0',
                                                            text: '원화단가',
                                                            editor: {
                                								xtype: 'textfield',
                                								editable: true,
                                								selectOnFocus: true,
                                								triggers: {
                                							        clear: {							//grid컬럼에 clear 버튼 생성
                                		                                cls: 'x-form-clear-trigger',
                                		                                hidden: false,					//clear 버튼 숨김                        				                        
                                		                                handler: 'onClearTrigger'		//clear 버튼 클릭시 함수 호출
                                		                            }
                                		                        }
                                                            }
                                                        },
                                                        {
                                                            xtype: 'numbercolumn',
                                                            align: 'end',
                                                            style: 'text-align:center;',
                                                            defaultWidth: 65,
                                                            align: 'end',
                                                            dataIndex: 'FOR_UPRICE',
                                                            format: '0.0',
                                                            text: '외화단가',
                                                            editor: {
                                								xtype: 'textfield',
                                								editable: true,
                                								selectOnFocus: true,
                                								triggers: {
                                							        clear: {							//grid컬럼에 clear 버튼 생성
                                		                                cls: 'x-form-clear-trigger',
                                		                                hidden: false,					//clear 버튼 숨김                        				                        
                                		                                handler: 'onClearTrigger'		//clear 버튼 클릭시 함수 호출
                                		                            }
                                		                        }
                                                            }
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 75,
                                                    text: '외주가공',
                                                    columns: [
                                                        {
                                                            xtype: 'numbercolumn',
                                                            align: 'end',
                                                            style: 'text-align:center;',
                                                            defaultWidth: 65,
                                                            align: 'end',
                                                            dataIndex: 'INPUT_UPRICE2',
                                                            format: '0.0',
                                                            text: '원화단가',
                                                            editor: {
                                								xtype: 'textfield',
                                								editable: true,
                                								selectOnFocus: true,
                                								triggers: {
                                							        clear: {							//grid컬럼에 clear 버튼 생성
                                		                                cls: 'x-form-clear-trigger',
                                		                                hidden: false,					//clear 버튼 숨김                        				                        
                                		                                handler: 'onClearTrigger'		//clear 버튼 클릭시 함수 호출
                                		                            }
                                		                        }
                                                            }
                                                        },
                                                        {
                                                            xtype: 'numbercolumn',
                                                            align: 'end',
                                                            style: 'text-align:center;',
                                                            defaultWidth: 65,
                                                            align: 'end',
                                                            dataIndex: 'FOR_UPRICE2',
                                                            format: '0.0',
                                                            text: '외화단가',
                                                            editor: {
                                								xtype: 'textfield',
                                								editable: true,
                                								selectOnFocus: true,
                                								triggers: {
                                							        clear: {							//grid컬럼에 clear 버튼 생성
                                		                                cls: 'x-form-clear-trigger',
                                		                                hidden: false,					//clear 버튼 숨김                        				                        
                                		                                handler: 'onClearTrigger'		//clear 버튼 클릭시 함수 호출
                                		                            }
                                		                        }
                                                            }
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 75,
                                                    defaultWidth: 70,
                                                    dataIndex: 'ORDER_GBN_CODE',
                                                    text: '발주구분',
                                                    editor: {
                                						xtype: 'combo',                                						
                                						displayField: 'GBN_NAME',
                                						valueField:  'GBN_CODE',                                						
                                						queryMode: 'local',
                                						allowBlank: false,
                                                        editable: false,
                                                        enableKeyEvents: true,
                                						bind: {
                                							store: '{cboStore_OrderGBN}'
                                						}
                                					},
                                					renderer: 'onRenderer_GBN'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 75,
                                                    defaultWidth: 70,
                                                    dataIndex: 'UPRICE_UNIT',
                                                    text: '단가단위',
                                                    editor: {
                                						xtype: 'combo',
                                						displayField: 'UPRICE_UNIT_NAME',
                                						valueField:  'UPRICE_UNIT',
                                						queryMode: 'local',
                                						allowBlank: false,
                                                        editable: false,
                                						bind: {
                                							store: '{cboStore_PriceUnit}'
                                						}
                                					},
                                					renderer: 'onSetUnit'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 85,
                                                    defaultWidth: 70,
                                                    dataIndex: 'VAT_FLAG',
                                                    text: '부가세구분',
                                                    editor: {
                                						xtype: 'combo',
                                						displayField: 'CODE_NAME_FULL',
                                						valueField: 'CODE_ID2',
                                						queryMode: 'local',
                                						allowBlank: false,
                                                        editable: false,
                                						bind: {
                                							store: '{storeCombo_VatFlag}'
                                						}
                                					},
                                					renderer: 'onRenderer_VAT_FLAG_NM' 
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 110,                                                    
                                                    dataIndex: 'VAT_IN_FLAG',
                                                    text: '부가세포함여부',
                                                    editor: {
                                						xtype: 'combo',
                                						displayField: 'CODE_NAME_FULL',
                                						valueField: 'CODE_ID2',
                                						queryMode: 'local',
                                						allowBlank: false,
                                                        editable: false,
                                						bind: {
                                							store: '{storeCombo_VatInFlag}'
                                						}
                                					},
                                					renderer: 'onRenderer_VAT_IN_FLAG_NM'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 75,
                                                    defaultWidth: 70,
                                                    dataIndex: 'CURRENCY_CODE',
                                                    text: '외화통화',
                                                    editor: {
                                						xtype: 'combo',
                                						displayField: 'CODE_NAME',
                                						valueField:  'CODE_',
                                						queryMode: 'local',
                                						allowBlank: false,
                                                        editable: false,
                                						bind: {
                                							store: '{cboStore_Currency}'
                                						}
                                					},
                                					renderer: 'onRenderer_CODE'
                                                },
                                                {
                                                    xtype: 'datecolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 67,
                                                    dataIndex: 'APPLY_DATE',
                                                    itemId:'APPLY_DATE',
                                                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>적용일',
                                                    format: 'Y-m-d',
                                                    editor: {
                                						xtype: 'datefield',
                                						format: 'Ymd',
                                						allowBlank: false,
                                                        editable: false
                                					},
                                					exportRenderer: true
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 69,
                                                    defaultWidth: 70,
                                                    dataIndex: 'BASE_NAME',
                                                    text: '처리자'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 130,
                                                    defaultWidth: 70,
                                                    dataIndex: 'OPTIME',
                                                    text: '처리일시',
                                                    exportRenderer: true,
                                                    renderer: function(value) {
                                						if (value.replace(/\s/g,"") != "") {
                                							value = value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8)+ ' ' + value.substring(8,10)+ ':' + value.substring(10,12);
                                						} 
                                						return value;
                                					}
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    xtype: 'panel',
                                    flex: 1,
                                    title: '구매단가 이력',
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch'
                                    },
                                    items: [
                                        {
                                            xtype: 'gridpanel',
                                            excelTitle: '구매단가 이력',
                                            itemId: 'grid_UnitPurchase_Records',
                                            flex: 1,
                                            height: 500,
                                            padding: 0,
                                            bind: {
                                				store: '{gridStore_UnitPurchase_Records}'
                                			},      
                                			viewConfig: {
                                				emptyText: '<center>데이터가 없습니다.</center>',
                                				stripeRows: true,
                                				enableTextSelection: true
                                			},
                                			plugins: [
                                				{
                                					ptype: 'gridexporter' // 플러그인 필수
                                				}
                                			],
                                            columns: [
                                                {
                                                    xtype: 'rownumberer',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    align: 'center',
                                                    dataIndex: 'string',
                                                    text: ''
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 85,
                                                    defaultWidth: 60,
                                                    dataIndex: 'MATERIAL_CODE',
                                                    text: '품목코드'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'left',
                                                    style: 'text-align:center;',
                                                    width: 150,
                                                    defaultWidth: 60,
                                                    dataIndex: 'MATERIAL_NAME',
                                                    text: '품목명'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 75,
                                                    text: '원자재 구매',
                                                    columns: [
                                                        {
                                                            xtype: 'numbercolumn',
                                                            align: 'end',
                                                            style: 'text-align:center;',
                                                            defaultWidth: 60,
                                                            dataIndex: 'INPUT_UPRICE',
                                                            format: '0.0',
                                                            text: '원화단가'
                                                        },
                                                        {
                                                            xtype: 'numbercolumn',
                                                            align: 'end',
                                                            style: 'text-align:center;',
                                                            defaultWidth: 60,
                                                            dataIndex: 'FOR_UPRICE',
                                                            format: '0.0',
                                                            text: '외화단가'
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 75,
                                                    text: '외주가공',
                                                    columns: [
                                                        {
                                                            xtype: 'numbercolumn',
                                                            align: 'end',
                                                            style: 'text-align:center;',
                                                            defaultWidth: 60,
                                                            dataIndex: 'INPUT_UPRICE2',
                                                            format: '0.0',
                                                            text: '원화단가'
                                                        },
                                                        {
                                                            xtype: 'numbercolumn',
                                                            align: 'end',
                                                            style: 'text-align:center;',
                                                            defaultWidth: 60,
                                                            dataIndex: 'FOR_UPRICE2',
                                                            format: '0.0',
                                                            text: '외화단가'
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 75,
                                                    defaultWidth: 60,
                                                    dataIndex: 'ORDER_GBN_NAME',
                                                    text: '발주구분'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 85,
                                                    defaultWidth: 70,
                                                    dataIndex: 'VAT_FLAG_NM',
                                                    text: '부가세구분'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 120,
                                                    dataIndex: 'VAT_IN_FLAG_NM',
                                                    text: '부가세포함여부'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 75,
                                                    defaultWidth: 60,
                                                    dataIndex: 'CODE_NAME_FULL',
                                                    text: '외화통화'
                                                },
                                                {
                                                    xtype: 'datecolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    align: 'center',
                                                    dataIndex: 'APPLY_DATE',
                                                    text: '적용일',
                                                    format: 'Y-m-d'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    dataIndex: 'BASE_NAME',
                                                    text: '처리자'
                                                },
                                                {
                                                    xtype: 'datecolumn',
                                                    align: 'center',
                                                    style: 'text-align:center;',
                                                    width: 130,
                                                    defaultWidth: 70,
                                                    align: 'center',
                                                    dataIndex: 'OPTIME',
                                                    text: '처리일시',
                                                    exportRenderer: true,
                                                    renderer: function(value) {
                                						if (value.replace(/\s/g,"") != "") {		// (\s는 공백일치, g는 문자열 전체 검색  value에 있는 공백을 없앰) '' 빈값이 아닐때
                                							value = value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8)+ ' ' + value.substring(8,10)+ ':' + value.substring(10,12);
                                						}   //0000-00-00-00-00 표현
                                						return value;
                                					}
                                                }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    xtype: 'panel',
                                    flex: 1,
                                    title: '입고내역',
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch'
                                    },
                                    items: [
                                        {
                                            xtype: 'gridpanel',
                                            excelTitle: '입고내역',
                                            itemId: 'grid_IN_History',
                                            flex: 1,
                                            height: 500,
                                            padding: 0,
                                            dockedItems: [
                                                {
                                                    xtype: 'toolbar',
                                                    dock: 'top',
                                                    padding: '10 0 10 0',
                                                    items: [
                                                        {
                                                            xtype: 'datefield',
                                                            itemId: 'date',
                                                            margin: '0 10 1 0',
                                                            fieldLabel: '입고일',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            labelWidth: 70,
                                                            value: new Date(),					//현재날짜
                                                            listeners: {						//하나 이상의 이벤트 핸들러 
                                                            	afterrender: function(value){
                                                            		var settingDate = new Date();
                                                            		settingDate.setMonth(settingDate.getMonth()-1);	//현재 달에서 -한달
                                                            		this.setValue(settingDate);						//datefield에 현재 날짜 셋팅
                                                            	}
                                                            }
                                                        },
                                                        {
                                                            xtype: 'displayfield',
                                                            margin: '0 10 1 0',
                                                            labelSeparator: ' ',
                                                            value: '~'
                                                        },
                                                        {
                                                            xtype: 'datefield',
                                                            margin: '0 25 1 0',
                                                            itemId: 'date_01',
                                                            fieldLabel: '',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            labelWidth: 70,
                                                            value: new Date()
                                                        },
                                                        {
                                                            xtype: 'button',
                                                            margin: '0 1 0 0',
                                                            text: '조회'
                                                        }
                                                    ]
                                                }
                                            ],
                                            plugins: [
                                    			{
                                    				ptype: 'gridexporter' // 플러그인 필수
                                    			}
                                    		],
                                            columns: [
                                                {
                                                    xtype: 'rownumberer',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    align: 'center',
                                                    dataIndex: 'string',
                                                    text: ''
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    dataIndex: 'string',
                                                    text: '입고번호'
                                                },
                                                {
                                                    xtype: 'datecolumn',
                                                    style: 'text-align:center;',
                                                    width: 80,
                                                    defaultWidth: 60,
                                                    align: 'center',
                                                    dataIndex: 'string',
                                                    text: '입고일'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    width: 80,
                                                    defaultWidth: 60,
                                                    dataIndex: 'string',
                                                    text: '구매처'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    width: 150,
                                                    defaultWidth: 60,
                                                    dataIndex: 'string',
                                                    text: '품목코드'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    width: 200,
                                                    defaultWidth: 60,
                                                    dataIndex: 'string',
                                                    text: '품목명'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    width: 150,
                                                    defaultWidth: 60,
                                                    dataIndex: 'string',
                                                    text: '규격'
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    align: 'center',
                                                    dataIndex: 'string',
                                                    text: '도면번호'
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    align: 'center',
                                                    dataIndex: 'string',
                                                    text: '입고수량'
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    align: 'center',
                                                    dataIndex: 'string',
                                                    text: '입고단가'
                                                },
                                                {
                                                    xtype: 'numbercolumn',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    align: 'center',
                                                    dataIndex: 'string',
                                                    text: '입고금액'
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    width: 70,
                                                    defaultWidth: 60,
                                                    dataIndex: 'string',
                                                    text: '처리자'
                                                },
                                                {
                                                    xtype: 'datecolumn',
                                                    style: 'text-align:center;',
                                                    defaultWidth: 60,
                                                    align: 'center',
                                                    dataIndex: 'string',
                                                    text: '처리일시',
                                                    exportRenderer: true
                                                }
                                            ]
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]

});