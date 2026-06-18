/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 공정그룹 등록
 * 파  일  명 : WPR104_VW
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.11.23
 * 테  이  블 : TPR101	
 * 참조 테이블: 
 * 수정이력 
 *    1. 2018.11.23
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *    2. 2018.11.29
 *       - 수정자   : 김기형
 *       - 수정내역 : 
 *    3. 2023.08.08
 *       - 수정자   : 김유진
 *       - 수정내역 :

 * 설      명 : 공정그룹을 등록하는 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR104_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR104_VW',

    controller: 'WPR104',
    viewModel: {
        type: 'WPR104'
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
            title: replaceLocale('공정그룹등록'),
            itemId: 'gridWPR104_01',
            bind: {
                store: '{storeWPR104_01}'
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
                    xtype: 'button',
                    text: replaceLocale('행추가'),
                    handler: 'onAddRow',
                    ui: 'btnCls_other2',
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer'
                },
                {
                    xtype: 'gridcolumn',
                    width: 150,
                    dataIndex: 'WORKCENTER_NAME',
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                        + replaceLocale('작업장명'),
                    editor: {
                        xtype: 'textfield',
                        allowBlank: false
                    },
                    cls: 'editColumnCls',
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('외주'),
                    cls: 'editColumnCls',
                    width: 60,
                    align: 'center',
                    sortable: false,
                    stopSelection: true,
                    menuDisabled: true,
                    dataIndex: 'OUTORDER_FLAG',
                    renderer: function (value, meta, rec) {
                        return new Ext.ux.CheckColumn().renderer(value);
                    }
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'OUT_MAN_RATE',
                    cls: 'editColumnCls',
                    width : 80,
                    format: '0,000.00',
                    text: replaceLocale('임율<br>(원/sec)'),
                    editor: {
                        xtype: 'numberfield',
                        format: '0,000.00',
                        maskRe: /[0-9]/,
                        decimalPrecision: 2,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false
                    }
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'WORKER_CNT',
                    cls: 'editColumnCls',
                    width : 80,
                    format: '0,000',
                    text: replaceLocale('인원수'),
                    editor: {
                        xtype: 'numberfield',
                        format: '0,000',
                        maskRe: /[0-9]/,
                        decimalPrecision: 0,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false
                    }
                },
                {
                    xtype: 'gridcolumn',
                    text: replaceLocale('비고'),
                    width: 200,
                    cls: 'editColumnCls',
                    dataIndex: 'WORKCENTER_DESC',
                    editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                        allowBlank: true
                    },
                },         
                {
                    xtype: 'checkcolumn',
                    cls: 'editColumnCls',
                    text: replaceLocale('미사용'),
                    width: 70,
                    dataIndex: 'DELETE_FLAG', //DELETE_FLAG
                }
            ]
        }
    ]
});
