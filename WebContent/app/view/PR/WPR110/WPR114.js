/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 생산일보 근태항묵 설정
 * 파  일  명 : WPR114
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 생산일보 근태항묵 설정 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR110.WPR114', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR114',

     controller: 'WPR114',
     viewModel: {
         type: 'WPR114'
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
                    title: replaceLocale('생산일보 근태항목 등록'),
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
                            itemId: 'onBtnAdd',
                            text: replaceLocale('행추가'),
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
                            text: replaceLocale('근태항목<br>코드'),
                            dataIndex: 'QC_NAME',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true
                            }
                        },
                        {
                            xtype: 'gridcolumn',
                            text: replaceLocale('근태항목명'),
                            dataIndex: 'QC_NAME',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true
                            }
                        },
        				{
        					xtype: 'checkcolumn',
        					dataIndex: 'DELETE_FLAG',
        					width: 100,
                            text: replaceLocale('생산/개발<br>의뢰No입력'),
        				},
        				{
        					xtype: 'checkcolumn',
        					dataIndex: 'DELETE_FLAG',
        					width: 100,
                            text: replaceLocale('일보데이터<br>입력여부'),
        				},
                    ]
                }
            ]
        }
    ]
});
