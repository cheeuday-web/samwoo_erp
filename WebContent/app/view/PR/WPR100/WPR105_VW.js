/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 중지항목등록
 * 파  일  명 : WPR105_VW.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.12.28
 * 수정이력 
 *    1. 2018.12.28
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 중지항목등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR105_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR105_VW',

    controller: 'WPR105',
    viewModel: {
        type: 'WPR105'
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

    items: [
        {
            xtype: 'gridpanel',
            itemId: 'gridWPR105_01',
            title: replaceLocale('중지항목등록 리스트'),
            flex: 1,
            bind: {
                store: '{storeWPR105_01}'
            },
            selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none'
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
                    xtype: 'addButton',
                    text: replaceLocale('행추가'),
                    ui: 'btnCls_other2',
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer'
                },
                {
                    xtype: 'gridcolumn',
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                        + replaceLocale('중지항목명'),
                    dataIndex: 'WORK_STOP_NAME',
                    width: 150,
                    editor: {
                        xtype: 'textfield',
                        allowBlank: false
                    },
                    cls: 'editColumnCls'
                },
                {
                    xtype: 'gridcolumn',
                    text: replaceLocale('중지항목설명'),
                    dataIndex: 'WORK_STOP_DESC',
                    width: 200,
                    editor: {
                        xtype: 'textfield',
                        allowBlank: false
                    }
                },
                {
                    xtype: 'gridcolumn',
                    text: replaceLocale('공정그룹'),
                    dataIndex: 'WORKCENTER_NAME',
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    width: 100,
                    dataIndex: 'WORK_NAME',
                    text: replaceLocale('사용공정'),
                    editor: {
                        xtype: 'textfield',
                        editable: false,
                        triggers: {
                            search: {
                                cls: 'x-form-search-trigger',
                                handler: 'onOpenWindow_Grid'
                            }
                        }
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('삭제'),
                    dataIndex: 'DELETE_FLAG',
                    width: 60,
                    align: 'center',
//                    items: [
//                        {
//                            iconCls: 'x-fas fa-minus-square',
//                            handler: 'onRemove'
//                        }
//                    ]
                }
            ]
        }
    ]

});
