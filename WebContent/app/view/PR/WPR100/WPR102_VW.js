/***************************************************************************
 * 프로그램명 :  > 공정흐름유형 등록
 * 파  일  명 : WPR102_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.01
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 공정흐름유형 등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR102_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR102_VW',

    // controller: 'WPR102_CT',
    // viewModel: {
    //     type: 'WPR102_ST'
    // },

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        }
    ],

    items: [
        {
            xtype: 'panel',
            flex: 1,
            padding: 10,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_01',
                    title: replaceLocale('공정흐름유형등록'),
                    // bind: {
                    // 	store: '{store_01}'
                    // },
                    viewConfig: {
                        enableTextSelection: true,
                        emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                        overItemCls: 'row-over-color-none'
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
                    tools: [
                        {
                            xtype: 'addButton',
                            text: replaceLocale('행추가'),
                            ui: 'btnCls_other2',
                        },
                        {
                            xtype: 'deleteButton',
                            text: replaceLocale('행삭제'),
                            ui: 'btnCls_other2',
                        }
                    ],
                    flex: 1,
                    margin: '0 10 0 0',
                    padding: 0,
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: replaceLocale('No'),
                            align: 'center',
                            //dataIndex: 'WORKORDER_SEQ',
                        },
                        {
                            xtype: 'gridcolumn',
                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                + replaceLocale('공정흐름유형'),
                            align: 'center',
                            width: 500,
                            dataIndex: 'WORKORDER_NM',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true
                            }
                        }
                    ]
                },
                {
                    xtype: 'panel',
                    flex: 1,
                    layout: {
                        type: 'hbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'grid',
                            itemId: 'grid_02',
                            title: replaceLocale(''),
                            // bind: {
                            //     store: '{store_02}'
                            // },
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: false,
                                plugins: {
                                    gridviewdragdrop: {
                                        containerScroll: true
                                    }
                                }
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
                            tools: [
                                {
                                    xtype: 'addButton',
                                    text: replaceLocale('행추가'),
                                    ui: 'btnCls_other2',
                                },
                                {
                                    xtype: 'deleteButton',
                                    text: replaceLocale('행삭제'),
                                    ui: 'btnCls_other2',
                                }
                            ],
                            flex: 1,
                            margin: '0 10 0 0',
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    text: replaceLocale('No'),
                                    align: 'center',
                                    dataIndex: 'WORKORDER_SEQ',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                        + replaceLocale('공정명'),
                                    align: 'center',
                                    dataIndex: 'WORK_CODE',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'WORK_NAME',
                                        valueField: 'WORK_CODE',
                                        editable: false,
                                        allowBlank: false,
                                        // bind: {
                                        //     store: '{storeCombo_Work}'
                                        // }
                                    },
                                    renderer: 'onRenderer_Work'
                                },
                                {
                                    xtype: 'checkcolumn',
                                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                        + replaceLocale('최종공정'),
                                    align: 'center',
                                    width: '100',
                                    dataIndex: 'LAST_FLAG',
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]

});