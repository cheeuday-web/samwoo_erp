/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 세금계산서발행
 * 파  일  명 : WSA501_WIN03.js
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.07.02
 * 수정이력 
 *    1. 2020.07.02
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행에서 전자세금계산서 발행 담당자 선택 View
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA500.WSA501_WIN03', {
    extend: 'Ext.window.Window',
    xtype: 'WSA501_WIN03',
    title: replaceLocale('전자세금계산서 담당자 선택'),

    controller: 'WSA501_WIN03_CT',
    viewModel: {
        type: 'WSA501_WIN03_ST'
    },

    width: 1000,
    height: '40%',
    minHeight: 500,

    layout: {
        type: 'hbox',
        align: 'stretch'
    },

    items: [
        {
            xtype: 'gridpanel',
            itemId: 'grid_01',
            flex: 1,
            bind: {
                store: '{store_01}'
            },
            columnLines: true,
            // selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                //overItemCls: 'row-over-color-none'
            },
            tbar: [
                {
                    xtype: 'textfield',
                    itemId: 'tf_ChargeMan',
                    name: 'CHARGE_MAN',
                    margin: '0 20 10 0',
                    fieldLabel: replaceLocale('발행 담당자'),
                    labelSeparator: ' ',
                    labelWidth: 70,
                    readOnly: true,
                    readOnlyCls: 'fieldReadOnlyCls'
                },
                {
                    xtype: 'textfield',
                    itemId: 'tf_Email',
                    name: 'EMAIL',
                    fieldLabel: replaceLocale('발행 이메일'),
                    labelSeparator: ' ',
                    labelWidth: 70,
                    readOnly: true,
                    readOnlyCls: 'fieldReadOnlyCls'
                },
                '->',
                {
                    xtype: 'button',
                    itemId: 'btnApply',
                    ui: 'btnCls_other2',
                    text: replaceLocale('적용')
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    text: 'No'
                },
                {
                    xtype: 'checkcolumn',
                    width: 70,
                    dataIndex: 'CUST_DEFAULT',
                    text: '기본사용',
                    listeners: {
                        checkchange: 'oncheckchange'
                    },
                    menuDisabled: true,
                    sortable: false
                },
                {
                    xtype: 'gridcolumn',
                    width: 110,
                    dataIndex: 'CHARGE_NAME',
                    text: '담당자명',
                    align: 'center',
                    menuDisabled: true,
                    sortable: false
                },
                {
                    xtype: 'gridcolumn',
                    width: 110,
                    dataIndex: 'HP_TEL',
                    text: '휴대폰번호',
                    align: 'center',
                    menuDisabled: true,
                    sortable: false
                },
                {
                    xtype: 'gridcolumn',
                    width: 150,
                    dataIndex: 'EMAIL',
                    text: 'E-MAIL',
                    menuDisabled: true,
                    sortable: false
                },
                {
                    xtype: 'gridcolumn',
                    flex: 1,
                    dataIndex: 'ADDRESS',
                    text: '주소',
                    menuDisabled: true,
                    sortable: false
                },
            ]
        }
    ],
    bbar: {
        ui: 'footer',
        items: [
            '->',
            {
                xtype: 'button',
                text: replaceLocale('닫기'),
                itemId: 'btnClose',
                ui: 'btnCls_other5',
                listeners: {
                    click: function (btn) {
                        btn.up('window').close();
                    }
                }
            }
        ]
    }
});