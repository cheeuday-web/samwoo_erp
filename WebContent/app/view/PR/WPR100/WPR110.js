/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 불량코드 등록
 * 파  일  명 : WPR110_VW.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.09.09
 * 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 불량코드등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR110', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR110',

     controller: 'WPR110',
     viewModel: {
         type: 'WPR110'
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
                    title: replaceLocale('불량코드 등록'),
                     bind: {
                         store: '{store_01}'
                     },
                    flex: 1,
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
                            text: replaceLocale('불량항목'),
                            style: 'text-align:center;',
                            width: 200,
                            dataIndex: 'QC_NAME',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true
                            }
                        }
                    ]
                }
            ]
        }
    ]

});
