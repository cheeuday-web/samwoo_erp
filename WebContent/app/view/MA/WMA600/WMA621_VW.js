Ext.define('iPlusERP.view.MA.WMA600.WMA621_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WMA621_VW',
    controller: 'WMA621_CT',
    viewModel: {
        type: 'WMA621_ST'
    },
    dockedItems: [
    	{
    		xtype: 'commonToolbar2',
    	}, 
	],
	layout: 'fit',
	items: [
		{
	        xtype: 'tabpanel',
	        itemId: 'tabpanel_Main',
	        deferredRender: false,
	        items: [
	        	{
		            itemId: 'tabpanel_01',
		            title: '창고 보관위치 정의',
		            flex: 1,
		            layout: {
		                type: 'hbox',
		                align: 'stretch'
		            },
		            items: [
		            	{
		            		flex:1,
		            		layout: {
		            			type: 'vbox',
		            			align: 'stretch'
		            		},
		            		scrollable: true,
		            		items: [
		            			{
					                xtype: 'fieldset',
					                collapsible: true,
					                items: [
					                	{
			                                xtype: 'fieldcontainer',
			                                layout: {
			                                    type: 'hbox',
			                                    align: 'stretch'
			                                },
			                                items: [
							                	{
							                		xtype: 'combobox',
							                        itemId: 'cbo_plantCode',
							                        fieldLabel: '사업장',
							                        labelAlign: 'right',
							                        labelSeparator: ' ',
							                        labelWidth: 90,
							                        width: 260,
							                        queryMode: 'local',
				        							displayField: 'CODE_NAME',
				        							valueField: 'CODE_ID',
							                        bind: {
							                            store: '{cboStore_Plant}'
							                        },
							                        editable: false,
							                    }, 
							                    {
							                        xtype: 'combobox',
							                        itemId: 'cbo_Warehouse',
							                        fieldLabel: '창고',
							                        labelAlign: 'right',
							                        labelSeparator: ' ',
							                        labelWidth: 70,
							                        queryMode: 'local',
							                        displayField: 'WAREHOUSE_NAME',
							                        valueField: 'WAREHOUSE_CODE',
							                        bind: {
							                            store: '{cboStore_Warehouse}'
							                        },
							                        value: '003',
							                        editable: false,
							                        enableKeyEvents: true
							                    }, 
							                    {
							                        xtype: 'textfield',
							                        itemId: 'tf_Search2',
							                        hidden:true,
							                        fieldLabel: '저장위치명 검색',
							                        labelAlign: 'right',
							                        labelSeparator: ' ',
							                        labelWidth: 90,
							                        width: 250,
							                        enableKeyEvents: true,
							                        labelAlign: 'right',
							                        margin: '0 0 0 10'
							                    }, 
							                    {
							                        xtype: 'fieldcontainer',
							                        flex: 1,
							                        margin: 0,
							                        fieldLabel: 'Label',
							                        hideLabel: true,
							                        hidden:true,
							                        layout: {
							                            type: 'hbox',
							                            align: 'stretch',
							                            padding: '0 0 1px 0'
							                        },
							                        items: [
							                            	{
							                            		xtype: 'displayfield',
							                            		value: '<span style="color:#FF696A;"><i class="fa fa-info-circle" aria-hidden="true"></i> 해당 화면은 창고별 Location을 등록하는 화면입니다.</span>',
							                            		margin: '0 0 0 10'
							                            	},{
																xtype: 'button',
																itemId: 'btn_Add01',
																text: 'Location 추가',
																ui: 'btnCls_other2',
																margin: '0 0 0 30'
							                            },
							                        ]
							                    },
							                    {
							                        xtype: 'fieldcontainer',
							                        flex: 1,
							                        margin: 0,
							                        fieldLabel: 'Label',
							                        hideLabel: true,
							                        hidden:true,
							                        items: [
							                     	   {
							                                xtype: 'textfield',
							                                itemId: 'tf_Search_rack',
							                                fieldLabel: '통합검색',
							                                labelAlign: 'right',
							                                labelSeparator: ' ',
							                                labelWidth: 90,
							                                flex: 1,
							                                enableKeyEvents: true,
							                                triggers: {
							                             	   clear: {
							                             		   cls: 'x-form-clear-trigger',
							                                        handler: 'onClearTriggerClick',
							                                        hidden: true
							                             	   }
							                                }
							                     	   }
							                 	   ]
							                    }
						                    ]
						                }
				                	]
	            				},
		            			{
			                       xtype: 'gridpanel',
			                       itemId: 'grid_01',
			                       flex: 1,
			                       bind: {
			                           store: '{gridStore_01}'
			                       }, 
			                       viewConfig: {
			                           emptyText: '<center>데이터가 없습니다.</center>',
			                           stripeRows: true,
			                           enableTextSelection: true
			                       },
			                       plugins: [
			                    	   {
			                    		   ptype: 'gridexporter'
			                    	   }
		                    	   ],
			                       columns: [
			                    	   {
			                    		   xtype: 'rownumberer',
				                           text: 'No'
				                       }, 
				                       {
				                           xtype: 'gridcolumn',
				                           width: 120,
				                           dataIndex: 'WAREHOUSE_NAME',
				                           text: '창고명',
				                           cls: 'columnCls01',
				                           editor: {
				                               xtype: 'textfield',
//				                               selectOnFocus: true
				                           },
				                           exportStyle: {
				                               width: 120
				                           },
				                       },{
				                           xtype: 'gridcolumn',
				                           width: 120,
				                           dataIndex: 'WAREHOUSE_CODE',
				                           text: '창고코드',
				                           cls: 'columnCls01',
				                           editor: {
				                               xtype: 'textfield',
//				                               selectOnFocus: true
				                           },
				                           exportStyle: {
				                               width: 120
				                           },
				                       }, {
				                           xtype: 'actioncolumn',
				                           text: '삭제',
				                           width: 40,
				                           align: 'center',
				                           menuDisabled: true,
				                           hidden:true,
				                           sortable: false,
				                           autoSizeColumn: true,
				                           items: [
				                        	   {
					                               handler: 'onRemove_Item01',
					                               getClass: function(v, meta, rec) {
					                                   return 'x-fas fa-minus-square';
					                               }
				                        	   }
			                        	   ]
				                       }
			                       ]
		            			},
//		            			도면추가 그리드
            					{
            						xtype: 'fieldcontainer',
//									padding: '0 0 0 5',
									items: [
										{
											xtype: 'form',
											itemId: 'form_Main2',
											flex: 1,
											margin: '0 0 1 0',
											items: [
												{
													xtype: 'fieldcontainer',
													flex: 1,
													margin: '0 0 1 0',
													fieldLabel: 'Label',
													hideLabel: true,
												}, 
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
															xtype: 'button',
															itemId: 'btn_Add05',
															text: 'Rack 생성',
															ui: 'btnCls_other2',
															margin: '0 0 0 0',
														},
													]
												},
											]
										}
									]
            					},
        					
		            			{
		            				xtype: 'gridpanel',
		            				itemId: 'grid_06',
		            				flex: 1,
		            				bind: {
		            					store: '{gridStore_house}'
		            				},
		            				viewConfig: {
		            					emptyText: '<center>데이터가 없습니다.</center>',
		            					stripeRows: true,
		            					enableTextSelection: true
		            				},
		            				plugins: [
		            					{
		            						ptype: 'gridexporter'
		            					},
		            					{
		            						ptype: 'cellediting',
		            						clicksToEdit: 1
		            					}
		            				],
	            					columns: [
	            						{
											xtype: 'rownumberer',
											text: 'No'
	            						}, 
	            						{
											xtype: 'gridcolumn',
											width: 120,
											dataIndex: 'RACK_NAME',
											text: 'Rack유형',
											cls: 'columnCls01',
											exportStyle: {
											    width: 120
											},
	            						},
            						]
		            			}
	            			
	            			],
	            		},
	            		//창고 보관위치 정의 탭 이미지
			            {
	            			flex:2,
		                    layout: {
		                    	type: 'vbox',
		                        align: 'stretch'
		                    },
		                    scrollable: true,
			                items: [
			                	{
									xtype: 'fieldset',
									layout: {
									    type: 'hbox',
									    align: 'stretch'
									},
									collapsible: true,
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
													layout: {
														type: 'hbox',
														align: 'stretch'
													},
													defaults: {
														labelAlign: 'right',
														labelSeparator: ' ',
														labelWidth: 90
													},
													items: [
														{
															xtype: 'numberfield',
															itemId: 'Rect_X',
															labelWidth: 50,
															labelSeparator: ' ',
															labelAlign: 'right',
															hidden:true
														},
														{
															xtype: 'numberfield',
															itemId: 'Rect_Y',
															labelWidth: 50,
															labelSeparator: ' ',
															labelAlign: 'right',
															hidden:true
														},
														{
															xtype: 'checkboxfield',
															fieldLabel: '세로',
															itemId: 'Width_Flag',
															labelWidth: 50,
															labelSeparator: ' ',
															labelAlign: 'right',
															hidden:true
														},
														{
															xtype: 'checkboxfield',
															fieldLabel: '삭제',
															itemId: 'ModFlag',
															labelWidth: 50,
															labelSeparator: ' ',
															labelAlign: 'right',
														},
														{
															xtype: 'textfield',
															labelAlign: 'right',
															labelSeparator: ' ',
															itemId: 'RACK_ID',
															reference: 'RACK_ID',
															fieldLabel: 'RackID',
															readOnly:true,
															hidden:true,
//															margin: '0 25 1 0',
															readOnlyCls: 'fieldReadOnlyCls'
														},
														{
															xtype: 'slider',
															width: 80,
															itemId:'RangeSlider',
															minValue : 1.0,
															maxValue : 5.0,
															increment: 0.1,
//															margin: '0 5 0 8',
															hidden:true,
															listeners: {
																changecomplete: 'onSlider'
															}
														},
														{
															xtype: 'button',
															text: '추가',
															hidden:true,
//															margin: '0 25 1 0',
														},
														{
															xtype: 'button',
															itemId: 'btn_onRegRack',
															text:'저장',
//															margin: '0 25 1 0',
															hidden:true,
															ui: 'btnCls_other3',
														},
														{
														    xtype: 'filefield',
														    name: 'uploadFile',
														    labelSeparator: '',
//														    margin: '0 25 1 0',
														    emptyText: '첨부파일을 선택해주세요.',
														    buttonText: '배경이미지 선택',
														    buttonOnly: true,
														    ui: 'default-small'
														},
														{
														    xtype: 'button',
														    itemId: 'btn_3DWindow',
//														    margin: '0 25 1 0',
														    ui: 'btnCls_other3',
														    hidden:true,
														    iconCls: 'x-fa fa-cube'
															  
														},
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
															labelAlign: 'right',
															emptyText: '001,002와 같은 형식으로 입력해 주세요.',
															labelSeparator: ' ',
															fieldLabel: 'Rack',
															reference: 'rack',
															hidden:true,
															labelWidth: 70,	
															itemId: 'PRackNum',
														},
													    {
													        xtype: 'numberfield',
													        labelAlign: 'right',
													        labelSeparator: ' ',
													        labelWidth: 90,	
													        hidden:true,
													        fieldLabel: '열',
													        itemId: 'row'
													    },
													    {
													        xtype: 'numberfield',
													        labelAlign: 'right',
													        labelSeparator: ' ',
													        hidden:true,
													        fieldLabel: '층',
													        labelWidth: 90,	
													        itemId: 'cell'
													    },
													]
												},
											]
										}
									]
		                		},
								{
								    itemId:'drawpanel',
									flex: 1,
			            			minWidth: 1080,
			            			maxWidth: 1080,
			            			minHeight: 790,
			            			maxHeight: 790,
								    html: '<div class="drawPanel" id ="drawPanel"></div>',
								    items: [
								    	   {
								    		   xtype: 'component',
								    		   hidden: true,
								    		   html: '<form id="printForm_WMA621_3D">' +
								                  '<input name="row">' +
								                  '<input name="col">' +
								                  '<input name="rackName">' +
								                  '<input name="Warehouse">' +
								                  '<input name="PRackNum">' +
								                  '</form>'
								    	   }
									   ]
								}, 
								{
								    //
								    xtype: 'panel',
								    itemId: 'panel_Draw2',
								    split: true,
								    hidden:true,
								    collapsed: false,
								    collapsible: false,
								    title: 'Location 단면도',
								    border: true,
								    
								  //  html: '<div align="center" style="background-color:white;" ><img id = "lotImage2" ></img></div>',
								    
								    layout: {
								        type: 'vbox',
								        align: 'stretch'
								    },
								    items: [
								    	{
								    		xtype: 'panel',
								    		flex:1,
								    		html : '<div class="drawShow" id ="drawShow">  </div> ',
								    		itemId:'drawShow',
								    	}
							    	],
								}
							]
			            }
	        		],
	        	},
	        	{
		            itemId: 'tabpanel_04',
		            title: '보관 Rack바코드 출력',
		            flex: 1,
		            layout: {
		                type: 'hbox',
		                align: 'stretch'
		            },
		            items: [
		            	{
	            			flex:2,
		                    layout: {
		                    	type: 'vbox',
		                        align: 'stretch'
		                    },
		                    scrollable: true,
			                items: [
			                	{
            						xtype: 'fieldset',
            						layout: {
            							type: 'hbox',
            							align: 'stretch'
            						},
            						collapsible: true,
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
			                                		layout: {
			                                			type: 'hbox',
			                                			align: 'stretch'
			                                		},
			                                		items: [
			                                			{
			                                				xtype: 'combobox',
			                                				itemId: 'cbf_PLANT2',
			                                				fieldLabel: '사업장',
			                                				labelAlign: 'right',
			                                				labelSeparator: ' ',
			                                				labelWidth: 90,
			                                				queryMode: 'local',
			                                				displayField: 'CODE_NAME_FULL',
			                                				valueField: 'CODE_ID2',
			                                				bind: {
			                                					store: '{cboStore_Plant}'
			                                				},
			                                				editable: false,
			                                				enableKeyEvents: true
			                                			},
			                                			{
		                                                  xtype: 'combobox',
		                                                  itemId: 'cbo_Warehouse4',
		                                                  fieldLabel: '창고',
		                                                  labelAlign: 'right',
		                                                  labelSeparator: ' ',
		                                                  labelWidth: 90,
		                                                  queryMode: 'local',
		                                                  displayField: 'WAREHOUSE_NAME',
		                                                  valueField: 'WAREHOUSE_CODE',
		                                                  bind: {
		                                                      store: '{cboStore_Warehouse}'
		                                                  },
		              										value: '003',
		                                                  editable: false,
		                                                  enableKeyEvents: true
			                                			}
													]
			                                	},
		                                	]
            							}
        							]
            					},
			                	{
			                        itemId:'drawPanel2',
			            			flex: 1,
			            			minWidth: 1080,
			            			maxWidth: 1080,
			            			minHeight: 790,
			            			maxHeight: 790,
				                    html: '<div class="drawPanel2" id ="drawPanel2"></div>',
				                }, 
		                	]
			            },
			            {
			
			          	   flex:1,
			          	   layout: {
			          		   type: 'vbox',
			          		   align: 'stretch'
			          	   },
			          	   items: [
			          		   {
			          			   flex:1,
		 		            	   layout: {
		 		                       type: 'hbox',
		 		                       align: 'stretch'
		 		                   },
		 		                   xtype: 'panel',
		 		                   itemId: 'panel_Draw2',
		 		                   split: true,
		 		                   scrollable: true,
		 		               	   flex:1,
		 		                   collapsed: false,
		 		                   collapsible: false,
		 		                   title: '보관 Rack 바코드 출력',
		 		                   border: true,
		 		                 //  html: '<div align="center" style="background-color:white;" ><img id = "lotImage2" ></img></div>',

		 		                   layout: {
		 		                       type: 'vbox',
		 		                       align: 'stretch'
		 		                   },
		 		                   items: [
		 		                	   {
		 		                		   xtype: 'panel',
		 		                		   html : '<div class="drawShow2" id ="drawShow2">  </div>',
		 		                		   itemId:'drawShow2',
		 		                		   height:400,
		 		                	   },
		 		                	   {
		 		                           xtype: 'gridpanel',
		 		                           itemId: 'grid_07',
		 		                           bind: {
		 		                               store: '{store2}'
		 		                           },
		 		                           viewConfig: {
		 		                               emptyText: '<center>데이터가 없습니다.</center>',
		 		                               stripeRows: true,
		 		                               enableTextSelection: true
		 		                           },
		 		                           plugins: [
		 		                        	   {
		 		                               ptype: 'gridexporter'
		 		                        	   }],
		 		                           tbar: [
		 		                        	   {
		 		                        		   xtype: 'button',
		 		                        		   itemId: 'onPrintLabel',
		 		                        		   text: '선택건 보관 Rack바코드 출력',
		 		                        	   }
	 		                        	   ],
		 		                           columns: [
		 		                        	   {
		 		                                   xtype: 'rownumberer',
		 		                                   text: 'No'
		 		                               }, 
		 		                               {
		 	                                        xtype: 'checkcolumn',
		 	                                        style: 'text-align:center;',
		 	                                        headerCheckbox: true,
		 	                                        width: 30,
		 	                                        dataIndex: 'PRINT_FLAG',
		 	                                        align: 'center',
		 	                                        text: '라벨',
		 	                                        menuDisabled: 'false',
		 	                                        sortable: 'false',
		 	                                        locked : true
		 	                                    },{
		 		                                   xtype: 'gridcolumn',
		 		                                   width: 80,
		 		                                   dataIndex: 'WL_NAME',
		 		                                   text: '위치식별코드',
		 		                                   cls: 'columnCls01',
		 		                                   exportStyle: {
		 		                                       width: 120
		 		                                   },
		 		                               
		 		                               },{
		 		                                   xtype: 'gridcolumn',
		 		                                   width: 80,
		 		                                   dataIndex: 'LOT_X',
		 		                                   text: '층',
		 		                                   cls: 'columnCls01',
		 		                                   renderer: function(value, meta, record) {
		 		                                	 return Math.floor(value);
		 		                                  },
		 		                                   exportStyle: {
		 		                                       width: 120
		 		                                   },
		 		                               },{
		 		                                   xtype: 'gridcolumn',
		 		                                   width: 80,
		 		                                   dataIndex: 'LOT_Y',
		 		                                   text: '열',
		 		                                   cls: 'columnCls01',
		 		                                   exportStyle: {
		 		                                       width: 120
		 		                                   }
		 		                               
		 		                               }
	 		                               ]
		 		                	   },
		 		                	   {
			 		                       xtype: 'component',
			 		                       hidden: true,
			 		                       html: '<form id="printForm_Label_WMA621">' +
			 		                       		'<input name="FACTORY_CODE">' +
			 		                           '<input name="WL_CODE">' +
			 		                           '<input name="WAREHOUSE_CODE">' +
			 		                           '</form>'
		 		                	   }
	 		                	   ]
			          		   }
		          		   ]
			            }
		            ],
	        	},
	        	{
		
		            itemId: 'tabpanel_03',
		            title: '품목 Rack 일괄매칭',
		            flex: 1,
		            layout: {
		                type: 'hbox',
		                align: 'stretch'
		            },
		            hidden: true,
  		            items: [
  		            	{
  		            	   flex:1,
  		            	   layout: {
  		                       type: 'hbox',
  		                       align: 'stretch'
  		                   },
  		                   xtype: 'panel',
  		                   itemId: 'panel_Draw3',
  		               	   flex:1,
  		                   border: true,
  		                   split: true,
   		                   scrollable: true,
   		               	   flex:1,
   		                   collapsed: false,
   		                   collapsible: false,
  		                   tbar: [
			                	{
                                    xtype: 'combobox',
                                    itemId: 'cbf_PLANT3',
                                    fieldLabel: '사업장',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 50,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                        store: '{cboStore_Plant}'
                                    },
                                    editable: false,
                                    enableKeyEvents: true
                                
			                	},{
    			                    xtype: 'combobox',
    			                    itemId: 'cbo_Warehouse2',
    			                    fieldLabel: '창고',
    			                    labelAlign: 'right',
    			                    labelSeparator: ' ',
    			                    labelWidth: 50,
    			                    queryMode: 'local',
    			                    displayField: 'WAREHOUSE_NAME',
    			                    valueField: 'WAREHOUSE_CODE',
    			                    bind: {
    			                        store: '{cboStore_Warehouse}'
    			                    },
									value: '003',
    			                    editable: false,
    			                    enableKeyEvents: true
			                	},{
    			                    xtype: 'textfield',
    			                    itemId: 'tf_RackName',
    			                    fieldLabel: '보관 Rack',
    			                    labelAlign: 'right',
    			                    labelSeparator: ' ',
    			                    labelWidth: 90,
    			                    checkChangeBuffer: 300,
    			                    enableKeyEvents: true,
    			                    triggers: {
    			                        clear: {
    			                            cls: 'x-form-clear-trigger',
    			                            handler: 'onClearTriggerClick',
    			                            hidden: false
    			                        }
    			                    }
    			                }
			                ],
			                layout: {
			                	type: 'vbox',
			                	align: 'stretch'
			                },
			                items: [
			                	{
    		                   	  xtype: 'panel',
    		                   	  html : '<div class="drawShow3" id ="drawShow3">  </div>',
    		                      itemId:'drawShow3',
    		                      height:400,
    		                      width : 500,
    		                   	},
    		                   	{
    		                   		//품목 Rack 일괄매칭 왼쪽 하단
  		                           xtype: 'gridpanel',
  		                           itemId: 'grid_08',
  		                           bind: {
  		                               store: '{store4}'
  		                           },

  		 			               scrollable: true,
  		                           viewConfig: {
  		                               emptyText: '<center>데이터가 없습니다.</center>',
  		                               scroll:true,
  		                           },
  		                           plugins: [{
  		                               ptype: 'gridexporter'
  		                           },
  		                           {
  		           					ptype: 'cellediting',
  		           					clicksToEdit: 1
  		                           }
  		                           ],
  		                           columns: [
  		                        	   {
  		                                   xtype: 'rownumberer',
  		                                   text: 'No'
  		                               }, 
  		                               {
  	                                        xtype: 'checkcolumn',
  	                                        style: 'text-align:center;',
  	                                        headerCheckbox: true,
  	                                        width: 30,
  	                                        dataIndex: 'PRINT_FLAG',
  	                                        align: 'center',
  	                                        text: '라벨',
  	                                        menuDisabled: 'false',
  	                                        sortable: 'false',
  	                                        hidden : true
  		                               },
  		                               {
  		                                   xtype: 'gridcolumn',
  		                                   width: 80,
  		                                   dataIndex: 'WL_NAME',
  		                                   text: '위치식별코드',
  		                                   cls: 'columnCls01',
  		                                   exportStyle: {
  		                                       width: 120
  		                                   },
  		                               
  		                               },
  		                               {
  		                                   xtype: 'gridcolumn',
  		                                   width: 80,
  		                                   dataIndex: 'LOT_X',
  		                                   text: '층',
  		                                   cls: 'columnCls01',
  		                                   renderer: function(value, meta, record) {
  		                                	 return Math.floor(value);
  		                                  },
  		                                   exportStyle: {
  		                                       width: 120
  		                                   },
  		                               },
  		                               {
  		                                   xtype: 'gridcolumn',
  		                                   width: 80,
  		                                   dataIndex: 'LOT_Y',
  		                                   text: '열',
  		                                   cls: 'columnCls01',
  		                                   exportStyle: {
  		                                       width: 120
  		                                   }
  		                               }
	                               ]
		                   		}
		                   	]
  		            	},
			            {
			          	   flex:1,
			          	   layout: {
			          		   type: 'vbox',
			          		   align: 'stretch'
			          	   },
			          	   items: [
			          		   {
			          			   //품목 Rack 일괄매칭 오른쪽
			          			   xtype: 'gridpanel',
			          			   itemId: 'grid_02',
			          			   flex: 1,
			          			   scrollable: true,
			          			   bind: {
			          				   store: '{gridStore_02}'
			          			   },
			          			   tbar : [
			          				   {
		    			                    xtype: 'textfield',
		    			                    itemId: 'tf_LocationName',
		    			                    fieldLabel: '저장위치명',
		    			                    labelAlign: 'right',
		    			                    labelSeparator: ' ',
		    			                    labelWidth: 90,
		    			                    checkChangeBuffer: 300,
		    			                    enableKeyEvents: true,
		    			                    triggers: {
		    			                        clear: {
		    			                            cls: 'x-form-clear-trigger',
		    			                            handler: 'onClearTriggerClick',
		    			                            hidden: false
		    			                        }
		    			                    }
		    			                },
		    			                {
		    			                    xtype: 'textfield',
		    			                    itemId: 'tf_materialQuality',
		    			                    fieldLabel: '재질검색',
		    			                    labelAlign: 'right',
		    			                    labelSeparator: ' ',
		    			                    labelWidth: 90,
		    			                    checkChangeBuffer: 300,
		    			                    enableKeyEvents: true,
		    			                    triggers: {
		    			                        clear: {
		    			                            cls: 'x-form-clear-trigger',
		    			                            handler: 'onClearTriggerClick',
		    			                            hidden: false
		    			                        }
		    			                    }
	    			                	},
	    			                	{
				                            xtype: 'button',
				                            itemId: 'btn_AddRow',
				                            text: '행추가',
				                            ui: 'btnCls_other2',
				                            margin: '0 0 0 30',
				                            hidden:true
				                        }
    			                	],
    			                	viewConfig: {
					                    emptyText: '<center>데이터가 없습니다.</center>',
					                    stripeRows: true,
					                    enableTextSelection: true
					                },
					                plugins: [{
					                    ptype: 'gridexporter'
					                },
					                {
										ptype: 'cellediting',
										clicksToEdit: 1
									}
					                ],
					                columns: [
					                	{
						                    xtype: 'rownumberer',
						                    text: 'No'
						                }, {
						                    xtype: 'gridcolumn',
						                    width: 120,
						                    dataIndex: 'RACK_ID',
						                    text: 'ID',
						                    hidden:true
						                }, {
						                    xtype: 'gridcolumn',
						                    width: 120,
						                    dataIndex: 'WAREHOUSE_NAME',
						                    text: '창고',
						                },{
						                    xtype: 'gridcolumn',
						                    width: 120,
						                    dataIndex: 'RACK_NAME',
						                    text: '렉명칭',
						                },{
						                    xtype: 'gridcolumn',
						                    width: 120,
						                    dataIndex: 'WL_NAME',
						                    text: '위치식별코드',
						                    
						                }, {
						                    xtype: 'gridcolumn',
						                    width: 120,
						                    dataIndex: 'MATERIAL_QUALITY',
						                    text: '재질',
						                    cls: 'columnCls01',
						                    editor: {
						    					xtype: 'combobox',
						    					queryMode: 'local',
						    					displayField: 'CODE_NAME_FULL',
						    					valueField: 'CODE_ID2',
						    					editable: false,
						    					bind: {
						    						store: '{storeCombo_06}'
						    					},
						    				},
						    				renderer: 'onRenderer_QUALITY'
						                },{
				
						            		
						                	xtype: 'gridcolumn',
						                	text: '두께 / THICKNESS_S',
						                	menuDisabled: true,
						                	sortable: false,
						                	columns: [
						                		{
						                			xtype: 'numbercolumn',
						                			align: 'right',
						                			menuDisabled: true,
						                            format: '0',
						            				style: 'text-align:right;',
						                			sortable: true,
						                			hideable: false,
						                			dataIndex: 'THICKNESS_S',
						                			draggable: false,
						                			text: 'FROM',
						                			editor: {
						                				xtype: 'numberfield',
						                                format: '0',
						                			}
						                		},{
						                			xtype: 'numbercolumn',
						                			align: 'right',
						                			dataIndex: 'THICKNESS_E',
						                            format: '0',
						            				style: 'text-align:right;',
						                			menuDisabled: true,
						                			sortable: true,
						                			hideable: false,
						                			draggable: false,
						                			text: 'TO',
						                			editor: {
						                				xtype: 'numberfield',
						                                format: '0',
						                			}
						                		}]
						                
						                },{
						
						    				xtype: 'gridcolumn',
						    				text: '폭 / SPEC_X_E',
						    				menuDisabled: true,
						    				sortable: false,
						    				columns: [
						    				{
						    					xtype: 'numbercolumn',
						    					align: 'right',
						    					menuDisabled: true,
						    					sortable: true,
						                        format: '0',
						    					hideable: false,
						        				style: 'text-align:right;',
						    					dataIndex: 'SPEC_X_S',
						    					draggable: false,
						    					text: 'FROM',
						    					editor: {
							    					xtype: 'numberfield',
							    				}
						    				},{
						    					xtype: 'numbercolumn',
						    					align: 'right',
						    					dataIndex: 'SPEC_X_E',
						    					menuDisabled: true,
						        				style: 'text-align:right;',
						                        format: '0',
						    					sortable: true,
						    					hideable: false,
						    					draggable: false,
						    					text: 'TO',
						    					editor: {
							    					xtype: 'numberfield',
							    				}
						    				}]
						                
						                },{
						                	xtype: 'gridcolumn',
						                	text: '길이',
						                	menuDisabled: true,
						                	sortable: false,
						                	hidden:true,
						                	columns: [
						                		{
						                			xtype: 'numbercolumn',
						                			style: 'text-align:center;',
						                			align: 'center',
						                			menuDisabled: true,
						                            format: '0',
						                			sortable: true,
						                			hideable: false,
						                			dataIndex: 'SPEC_Y_S',
						                			draggable: false,
						                			text: 'FROM',
						                			editor: {
						                				xtype: 'numberfield',
						                			}
						                		},{
						                			xtype: 'numbercolumn',
						                			style: 'text-align:center;',
						                			align: 'center',
						                			dataIndex: 'SPEC_Y_E',
						                            format: '0',
						                			menuDisabled: true,
						                			sortable: true,
						                			hideable: false,
						                			draggable: false,
						                			text: 'TO',
						                			editor: {
						                				xtype: 'numberfield',
						                			}
						                		}]
						                }, {
						                    xtype: 'gridcolumn',
						                    align: 'center',
						                    dataIndex: 'OPMAN_NAME',
						                    text: '최종등록자',
						                    width: 80,
						                    exportStyle: {
						                        alignment: {
						                            horizontal: 'center'
						                        },
						                        width: 140
						                    },
						                }, {
						                    xtype: 'datecolumn',
						                    align: 'center',
						                    width: 120,
						                    dataIndex: 'OPTIME',
						                    format: 'Y-m-d H:i:s',
						                    text: '최종변경일시',
						                    exportRenderer: true,
						                    exportStyle: {
						                        alignment: {
						                            horizontal: 'center'
						                        },
						                        width: 200
						                    },
						                }
					                ]
			          		   }
		          		   ]
			            }
	            	],
		        },
		        {
			
			        itemId: 'tabpanel_02',
			        title: '재고현황',
			        flex: 1,
			        layout: {
			            type: 'hbox',
			            align: 'stretch'
			        },
		            hidden: true,
		            items: [{
		            	   flex:1,
		            	   layout: {
		                       type: 'hbox',
		                       align: 'stretch'
		                   },
		                   xtype: 'panel',
		                   itemId: 'panel_Draw4',
		               	   flex:1,
		                   border: true,
		                   split: true,
		                   scrollable: true,
		               	   flex:1,
		                   collapsed: false,
		                   collapsible: false,
		                   tbar: [
			                	{
				                    xtype: 'textfield',
				                    itemId: 'tf_Search_rack',
				                    fieldLabel: '품목검색 (품목코드)',
				                    labelAlign: 'right',
				                    labelSeparator: ' ',
				                    labelWidth: 90,
				                    checkChangeBuffer: 300,
				                    enableKeyEvents: true,
				                    triggers: {
				                        clear: {
				                            cls: 'x-form-clear-trigger',
				                            handler: 'onClearTriggerClick',
				                            hidden: false
				                        }
				                    }
					                },{
		                                xtype: 'combobox',
		                                itemId: 'cbo_Warehouse3',
		                                fieldLabel: '창고',
		                                labelAlign: 'right',
		                                labelSeparator: ' ',
		                                labelWidth: 50,
		                                queryMode: 'local',
		                                displayField: 'WAREHOUSE_NAME',
		                                valueField: 'WAREHOUSE_CODE',
		                                bind: {
		                                    store: '{cboStore_Warehouse}'
		                                },
										value: '003',
		                                editable: false,
		                                enableKeyEvents: true
		                            
					                }
			                ],
		                   layout: {
		                       type: 'vbox',
		                       align: 'stretch'
		                   },
		                   items: [
		                	   {
			                   	  xtype: 'panel',
			                   	html: '<div class="container" id ="container"><div class="drawPanel4" id ="drawPanel4"></div></div>',
			                      itemId:'drawShow4',
			                      flex:1,
		                	   }
	                	   ]
		            	}
		            ]
		        },
		        {
					title: '품목별 Location 설정',
					itemId: 'tabpanel_SetLocationByItem',//tabpanel_02
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
		            	{
		            		flex: 1,
		            		layout: {
		            			type: 'vbox',
		            			align: 'stretch'
		            		},
		            		scrollable: true,
		            		items: [
		            			{
					                xtype: 'fieldset',
					                collapsible: true,
					                items: [
					                	{
			                                xtype: 'fieldcontainer',
			                                layout: {
			                                    type: 'hbox',
			                                    align: 'stretch'
			                                },
			                                items: [
			    								{
			    									xtype: 'combobox',
			    									itemId: 'cbo_Warehouse5',//cbo_Warehouse2
			    									fieldLabel: '창고',
			    									labelAlign: 'right',
			    									labelSeparator: ' ',
			    									labelWidth: 50,
			    									queryMode: 'local',
			    									displayField: 'WAREHOUSE_NAME',
			    									valueField: 'WAREHOUSE_CODE',
			    									bind: {
			    										store: '{cboStore_Warehouse}'
			    									},
			    									value: '003',
			    									editable: false,
			    									enableKeyEvents: true
			    								},
			    								{
			    									xtype: 'textfield',
			    									itemId: 'tf_LocationName2',//tf_LocationName
			    									fieldLabel: 'Location명',
			    									labelAlign: 'right',
			    									labelSeparator: ' ',
			    									labelWidth: 90,
//			    									flex: 2,		
			    									checkChangeBuffer: 300,
			    									enableKeyEvents: true,							
			    									triggers: {
			    										clear: {
			    											cls: 'x-form-clear-trigger',
			    											handler: 'onClearTriggerClick',
			    											hidden: false
			    										}
			    									}
			    								}
			    							]
						                }
				                	]
	            				},
	            				{
	    							xtype: 'gridpanel',
	    							itemId : 'grid_chooseLocation',//grid_02
	    							flex: 1.5,
	    							bind: {
	    								store: '{gridStore_chooseLocation}'//gridStore_02
	    							},
	    							viewConfig: {
	    								emptyText: '<center>데이터가 없습니다.</center>',
	    								stripeRows: true,
	    								enableTextSelection: true
	    							},
	    							plugins: [{
	    								ptype: 'gridexporter'
	    							}],
	    							columns: [
	    								{
	    									xtype: 'rownumberer',  
	    									text: 'No'
	    								},
	    								{
	    									xtype: 'gridcolumn',
	    									width: 200,
	    									dataIndex: 'WL_NAME',
	    									text: 'Location명',
	    									exportStyle: {
	    				                    	width: 400
	    				                    },
	    								},
	    								{
	    									xtype: 'gridcolumn',
	    									width: 200,
	    									dataIndex: 'WL_DESC',
	    									text: '비고',
	    									exportStyle: {
	    				                    	width: 400
	    				                    },
	    								},
	    								{
	    									xtype: 'numbercolumn',
	    									width: 55,
	    									dataIndex: 'APPLY_CNT',
	    									format: '0,000',
	    									text: '적재품목<br>갯수',
	    									exportStyle: {
	    										alignment: { horizontal: 'right' },
	    				                    	width: 140
	    				                    },
	    								},
	    								{
	    									xtype: 'gridcolumn',
	    									align: 'center',
	    									dataIndex: 'OPMAN_NAME',
	    									text: '최종등록자',
	    									width: 80,
	    									exportStyle: {
	    										alignment: { horizontal: 'center' },
	    				                    	width: 140
	    				                    },
	    								},
	    								{
	    									xtype: 'datecolumn',
	    									align: 'center',
	    									width: 120,
	    									dataIndex: 'OPTIME',
	    									format: 'Y-m-d H:i:s',
	    									text: '최종변경일시',
	    									exportRenderer: true,
	    									exportStyle: {
	    										alignment: { horizontal: 'center' },
	    				                    	width: 200
	    				                    },
	    								}
	    							]
	    						}
	            			]
		            	},
						{
							layout: {type:'vbox', align:'center', pack: 'center'},
							style: 'border-right:1px solid #eee;',
							bodyPadding: '0 5',
							items: [
								{
									xtype: 'component',
									html: '<span style="color:#3867E8;"><i class="fa fa-angle-double-right fa-4x" aria-hidden="true"></i></span>',
								}
							]
						},
						{
							flex: 1,
							layout: {
								type: 'vbox',
								align: 'stretch'
							},
							items: [
								{
									xtype: 'gridpanel',
									itemId: 'grid_loadingItem',//grid_03
									title: '<span style="font-weight:bold;color:#3892D4;">|</span> Location별 적재품목 선택',
									ui: 'light',
									flex: 3,
									bind: {
										store: '{gridStore_loadingItem}'//gridStore_03
									},
									viewConfig: {
										emptyText: '<center>데이터가 없습니다.</center>',
										stripeRows: true,
										enableTextSelection: true
									},
									tools: [
										{
											xtype: 'button',
											itemId: 'btn_Refresh',
											ui: 'btnCls_other3',
											iconCls: 'x-fa fa-refresh'
										}
									],
									tbar: [
										{
											xtype: 'fieldset',
											title: '상세검색',
											flex: 1,
											layout: 'hbox',
											defaults: {
												margin: '0 5 5 0'
											},
											collapsible: true,
											items: [
												{
													xtype: 'button',
													text: '선택사항',
													iconAlign: 'right',
													// iconCls: 'x-fa fa-caret-down',
													ui: 'btnCls_other3',
													menu: [
														{
															xtype: 'combobox',
															itemId: 'combo_01',
															emptyText: '품목계정',
															autoEl: {
																'data-qtip': "품목계정"
															},
															queryMode: 'local',
															displayField: 'CODE_NAME',
															valueField: 'CODE_ID',
															bind: {
																store: '{storeCombo_01}'
															},
															value: '1120402',
															forceSelection: true
														},
														{
															xtype: 'combobox',
															itemId: 'combo_02',
															emptyText: '대분류',
															autoEl: {
																'data-qtip': "대분류"
															},
															queryMode: 'local',
															displayField: 'CODE_NAME',
															valueField: 'CODE_ID',
															bind: {
																store: '{storeCombo_02}'
															},
															forceSelection: true
														},
														{
															xtype: 'combobox',
															itemId: 'combo_03',
															emptyText: '중분류',
															autoEl: {
																'data-qtip': "중분류"
															},
															queryMode: 'local',
															displayField: 'CODE_NAME',
															valueField: 'CODE_ID',
															bind: {
																store: '{storeCombo_03}'
															},
															forceSelection: true
														},
														{
															xtype: 'combobox',
															itemId: 'combo_04',
															emptyText: '소분류',
															autoEl: {
																'data-qtip': "소분류"
															},
															queryMode: 'local',
															displayField: 'CODE_NAME',
															valueField: 'CODE_ID',
															bind: {
																store: '{storeCombo_04}'
															},
															forceSelection: true
														},
														{
															xtype: 'combobox',
															itemId: 'combo_05',
															emptyText: '사용구분',
															queryMode: 'local',
															displayField: 'CODE_NAME_FULL',
															valueField: 'CODE_ID2',
															bind: {
																store: '{storeCombo_05}'
															},
															autoEl: {
																'data-qtip': "사용구분"
															},
															value: '0',
															forceSelection: true
														},
														{
															xtype: 'combobox',
															itemId: 'cbf_PLANT4',//cbf_PLANT
															emptyText: '사업장',
															queryMode: 'local',
															displayField: 'CODE_NAME_FULL',
															valueField: 'CODE_ID2',
															bind: {
																store: '{cboStore_Plant}'
															},
															autoEl: {
																'data-qtip': "사업장"
															},
															hidden: true,
															forceSelection: true
														},
														{
															xtype: 'combobox',
															itemId: 'cbo_SearchGubun',
															emptyText: '조회구분',
															autoEl: {
																'data-qtip': "조회구분"
															},
															queryMode: 'local',
															displayField: 'CODE_NAME_FULL',
															valueField: 'CODE_ID2',
															bind: {
																store: '{cboStore_SearchGubun}'
															},
						//									editable: false,
//															selectOnFocus: true,
															enableKeyEvents: true,
															hidden: true
														},
														{
															xtype: 'toolbar',
															items: [
																{
																	xtype: 'button',
																	itemId: 'btn_OptionApply',
																	ui: 'btnCls_other2',
																	text: '적용하기'
																},
																'->',
																{
																	xtype: 'button',
																	itemId: 'btn_OptionReset',
																	ui: 'btnCls_other3',
																	iconCls: 'x-fa fa-refresh',
																	text: '초기화'
																}
															]
														}
													]                                
												},
												{
													xtype: 'tbspacer',
													flex: 1
												},
												{
													xtype: 'textfield',
													itemId: 'tf_SearchLoadingItem',//tf_Search
													fieldLabel: '통합검색',
													labelAlign: 'right',
													labelSeparator: ' ',
													labelWidth: 90,
													flex: 2,		
													checkChangeBuffer: 300,
													enableKeyEvents: true,							
													triggers: {
														clear: {
															cls: 'x-form-clear-trigger',
															handler: 'onClearTriggerClick',
															hidden: true
														}
													}
												}
											]
										}
									],
									columns: [
										{
											xtype: 'rownumberer',
											menuDisabled: true,
											sortable: false
										},
										{
											xtype: 'gridcolumn',
											style: 'text-align:center;',
											align: 'center',
											width: 70,
											dataIndex: 'MATERIAL_FLAG_NAME',
											text: '품목계정'
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'ITEM_CODE',
											text: '품목코드',
											align: 'center',
											width: gColdWidth_MaterialCode
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MATERIAL_NAME',
											text: '품목명',
											width: gColdWidth_MaterialName
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MATERIAL_SPEC',
											text: '규격',
											width: gColdWidth_MaterialSpec
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'PART_NO',
											text: 'Part No',
											width: gColdWidth_PartNo
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MANUFACTORY',
											text: '제조사',
											width: gColdWidth_Manufactory
										},
										{
											xtype: 'checkcolumn',
											width: 70,
											text: '선택창고<br>등록여부',
											align: 'center',
											sortable: false,
											menuDisabled: true,
											disabled: true,
											dataIndex: 'CREATE_FLAG'
										}
									]
								},													
								{
									layout: 'center',
									style: 'border-bottom:1px solid #eee;',
									// bodyPadding: '5 0',
									items: [
										{
											xtype: 'component',
											html: '<span style="color:#3867E8;"><i class="fa fa-angle-double-down fa-4x" aria-hidden="true"></i></span>',
										}
									]
								},
								{
									xtype: 'gridpanel',
									itemId: 'grid_loadedItem',//grid_04
									title: '<span style="font-weight:bold;color:#3892D4;">|</span> Location별 적재품목',
									ui: 'light',
									flex: 1,
									bind: {
										store: '{gridStore_loadedItem}'//gridStore_04
									},
									viewConfig: {
										emptyText: '<center>데이터가 없습니다.</center>',
										stripeRows: true,
										enableTextSelection: true
									},
									plugins: [{
										ptype: 'gridexporter'
									}],
									columns: [
										{
											xtype: 'rownumberer',
											menuDisabled: true,
											sortable: false
										},
										{
											xtype: 'gridcolumn',
											style: 'text-align:center;',
											align: 'center',
											width: 70,
											dataIndex: 'MATERIAL_FLAG_NAME',
											text: '품목계정'
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'ITEM_CODE',
											text: '품목코드',
											align: 'center',
											width: gColdWidth_MaterialCode
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MATERIAL_NAME',
											text: '품목명',
											width: gColdWidth_MaterialName
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MATERIAL_SPEC',
											text: '규격',
											width: gColdWidth_MaterialSpec
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'PART_NO',
											text: 'Part No',
											width: gColdWidth_PartNo
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MANUFACTORY',
											text: '제조사',
											width: gColdWidth_Manufactory
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'LOCATION',
											text: 'Location',
											flex: 1
										},
										{ 
											xtype: 'actioncolumn',
											text: '삭제',
											width: 50, 
											align: 'center',  
											menuDisabled: true,
											sortable: false,
											items: [
												{
													iconCls: 'x-fas fa-minus-square', 
													handler: 'onRemove_Item02'
												}
											]
										}
									]
								}
							]
						}
					]
				},
				{
					title: '창고별 location별 품목현황',
					itemId: 'tabpanel_warehouseItemLocation',//tabpanel_03
                    layout: {
                    	type: 'hbox',
                        align: 'stretch'
                    },
                    scrollable: true,
					items: [
						{
							layout: {
								type: 'vbox',
								align: 'stretch'
							},
							flex: 1,
							items: [
								{
					                xtype: 'fieldset',
					                collapsible: true,
					                items:[
					                	{
					                		xtype: 'fieldcontainer',
			                                layout: {
			                                    type: 'hbox',
			                                    align: 'stretch'
			                                },
											items: [
												{
													xtype: 'combobox',
													itemId: 'cbo_Warehouse6',//cbo_Warehouse3
													fieldLabel: '창고',
													labelAlign: 'right',
													labelSeparator: ' ',
													labelWidth: 90,
							                        width: 260,
													queryMode: 'local',
													displayField: 'WAREHOUSE_NAME',
													valueField: 'WAREHOUSE_CODE',
													bind: {
														store: '{cboStore_Warehouse}'
													},
													value: '003',
													forceSelection: true,
													enableKeyEvents: true,
													triggers: {
												        clear: {
							                                cls: 'x-form-clear-trigger',
							                                hidden: true,
									                        hideOnReadOnly: false,
							                                handler: 'onClearTriggerClick'
							                            }
							                        }
												},
//												{
//													xtype: 'tbspacer',
//													flex: 1
//												},
												{
													xtype: 'textfield',
													itemId: 'tf_Search1',
													fieldLabel: '통합검색',
													labelAlign: 'right',
													labelSeparator: ' ',
													labelWidth: 90,
													checkChangeBuffer: 300,
													enableKeyEvents: true,							
													triggers: {
														clear: {
															cls: 'x-form-clear-trigger',
															handler: 'onClearTriggerClick',
															hidden: true
														}
													}
												},
											]
										},
										{
											xtype: 'displayfield',
											value: '<span style="color:#FF696A;"><i class="fa fa-info-circle" aria-hidden="true"></i> 해당 화면은 창고별 Location별 품목을 조회하는 화면입니다.</span>',
										},
					                ]
			        			},
		        				{
									xtype: 'gridpanel',
									itemId: 'grid_warehouseItemLocation',//grid_05
									bind: {
										store: '{gridStore_warehouseItemLocation}'//gridStore_05
									},
									flex: 1,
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
											ptype: 'gridexporter'
										}
									],
									columns: [
										{ 
											xtype: 'rownumberer',					
											text: 'No'
										},
										{
											xtype: 'gridcolumn',
											width: 200,
											dataIndex: 'WAREHOUSE_NAME',
											text: '창고명',
											cls: 'columnCls01',
											exportStyle: {
						                    	width: 200
						                    },
										},
										{
											xtype: 'gridcolumn',
											width: 120,
											dataIndex: 'WL_NAME',
											text: 'Location명',
											cls: 'columnCls01',
											exportStyle: {
						                    	width: 400
						                    },
										},
										{
											xtype: 'gridcolumn',
											style: 'text-align:center;',
											align: 'center',
											width: 70,
											dataIndex: 'MATERIAL_FLAG_NAME',
											text: '품목계정',
											exportStyle: {
												alignment: { horizontal: 'center' },
						                    	width: 120
						                    },
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MATERIAL_CODE',
											text: '품목코드',
											align: 'center',
											width: gColdWidth_MaterialCode,
											exportStyle: {
												alignment: { horizontal: 'center' },
						                    	width: 120
						                    },
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MATERIAL_NAME',
											text: '품목명',
											width: gColdWidth_MaterialName,
											exportStyle: {
						                    	width: 400
						                    },
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MATERIAL_SPEC',
											text: '규격',
											width: gColdWidth_MaterialSpec,
											exportStyle: {
						                    	width: 400
						                    },
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'PART_NO',
											text: 'Part No',
											width: gColdWidth_PartNo,
											exportStyle: {
						                    	width: 400
						                    },
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MANUFACTORY',
											text: '제조사',
											width: gColdWidth_Manufactory,
											exportStyle: {
						                    	width: 200
						                    },
										},
									]
								}
							]
						},
						{
	            			flex:2,
		                    layout: {
		                    	type: 'vbox',
		                        align: 'stretch'
		                    },
		                    scrollable: true,
			                items: [
								{
								    itemId:'drawpanel3',
									flex: 1,
			            			minWidth: 1080,
			            			maxWidth: 1080,
			            			minHeight: 790,
			            			maxHeight: 790,
								    html: '<div class="drawPanel3" id ="drawPanel3"></div>',
								    items: [
								    	   {
								    		   xtype: 'component',
								    		   hidden: true,
								    	   }
									   ]
								}, 
								{
								    //얜뭐지
								    xtype: 'panel',
								    itemId: 'panel_Draw2',
								    split: true,
								    hidden:true,
								    collapsed: false,
								    collapsible: false,
								    title: 'Location 단면도',
								    border: true,
								    
								  //  html: '<div align="center" style="background-color:white;" ><img id = "lotImage2" ></img></div>',
								    
								    layout: {
								        type: 'vbox',
								        align: 'stretch'
								    },
								    items: [
								    	{
								    		xtype: 'panel',
								    		flex:1,
								    		html : '<div class="drawShow" id ="drawShow">  </div> ',
								    		itemId:'drawShow',
								    	}
							    	],
								}
							]
			            }
					]
				}
	        ],
		}
	],
});