/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 기타 노무비 항목 등록
 * 파  일  명 : WPR115
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 기타 노무비 항목 등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR110.WPR115', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR115',

     controller: 'WPR115',
     viewModel: {
         type: 'WPR115'
     },

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        }
    ],

    tbar: [
        {
            xtype: 'fieldset',
            width: '100%',
            title: replaceLocale('상세검색'),
            collapsible: true,
            hidden: true,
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
                        type: 'hbox',
                        align: 'stretch'
                    },
                    padding: '5 5',
                    items: [
                        {
                            xtype: 'combobox',
                            fieldLabel: replaceLocale('회사'),
                            itemId: 'FACTORY',
                            labelAlign: 'right',
                            queryMode: 'local',
                            labelSeparator: ' ',
                            labelWidth: 90,
                            displayField: 'CODE_NAME',
                            valueField: 'CODE_ID',
                             bind: {
                                 store: '{storeCombo_01}'
                             }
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
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_01',
                    title: replaceLocale('기타 노무비 항목 등록'),
                     bind: {
                         store: '{store_01}'
                     },
                    flex: 1,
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
                            clicksToEdit: 1,
                        },
                        {
                            ptype: 'gridexporter'
                        }
                    ],
                    tools: [
                    	{
        					xtype: 'button',
        					itemId: 'btn_AddReqItem',
        		            margin: '0 15 0 0',
        					text: replaceLocale('공정절차 임율 일괄반영'),
        					autoEl: {
        						'data-qtip': "하단의 임율을 공정절차등록의 기타노무비에 일괄 반영합니다. <br>" +
        								"(공정절차의 기타노무비 계산값도 재계산되어 반영됩니다.)"
        					},
        					ui: 'btnCls_other2',
        				},
                        {
                            xtype: 'button',
                            itemId: 'onBtnAdd',
                            text: replaceLocale('행추가'),
                            autoEl: {
        						'data-qtip': "최대 50개까지 등록 가능합니다."
        					},
                            ui: 'btnCls_other2'
                        },
                        {
                            xtype: 'button',
                            itemId: 'onBtnDelete',
                            text: replaceLocale('행삭제'),
                            ui: 'btnCls_other2'
                        }
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer',
                            dataIndex: 'string'
                        },
                        {
                            xtype: 'gridcolumn',
                            text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>항목'),
                            dataIndex: 'COL_NAME',
                            width : 200,
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true
                            }
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'PLANT_CODE',
                            width : 150,
                            text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>사업부'),
                            cls: 'editColumnCls',
                            editor: {
                                xtype: 'combo',
                                queryMode: 'local',
                                 displayField: 'CODE_NAME',
                                valueField: 'CODE_ID',
                                 bind: {
                                     store: '{storeCombo_Plant}'
                                 }
                            },
                            renderer: 'onRenderer_combo_Plant'
                        },
        				{
        					xtype: 'numbercolumn',
        					dataIndex: 'MAN_RATE',
        					width: 100,
                            text: replaceLocale('임율(원/sec)'),
        				},
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'BASE_NAME',
		                    width : 100,
		                    text: replaceLocale('최종등록자'),
		                },
		                {
                            text: replaceLocale('최종등록일'),
                            width : 130,
                            align: 'center',
                            dataIndex: 'OPTIME2',
		                    renderer: function(value) {
						        if (!value || value.length < 12) return value; // 유효성 검사
						
						        // 12자리 문자열 → 날짜 포맷 변환
						        var year = value.substring(0, 4);
						        var month = value.substring(4, 6);
						        var day = value.substring(6, 8);
						        var hour = value.substring(8, 10);
						        var minute = value.substring(10, 12);
						        
						        return year + '-' + month + '-' + day + ' ' + hour + ':' + minute;
						    }
                        }
                    ]
                }
            ]
        }
    ]
});
