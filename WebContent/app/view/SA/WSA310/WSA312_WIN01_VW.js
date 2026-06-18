/***************************************************************************
 * 프로그램명 : K/D 섷정 win
 * 파  일  명 : WSA312_WIN01_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.20
 * 테  이  블 : TCO501, TCO403, TSA308A, TAC102
 * 참조 테이블: TCO101, TIN114, TCO408, TCO601,  TMA921, TCO102, TMA920, TCO102, TCO202
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 :K/D 설정 win view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW', {
  extend: 'Ext.window.Window',
  xtype: 'WSA312_WIN01_VW',
  title: replaceLocale('K/D 설정'),

  controller: 'WSA312_WIN01',
  viewModel: 'WSA312_WIN01',

  width: '80%',
  height: '70%',
  minHeight: 500,
  maximizable: true,

  layout: {
    type: 'hbox',
    align: 'stretch',
  },

  tbar: [
    {
      xtype: 'form',
      itemId: 'formMain',
      minWidth: 1682,
      items: [
        {
          xtype: 'fieldset',
          flex: 1,
          title: replaceLocale('수주정보'),
          itemId: 'formMain',
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          defaults: {
            anchor: '100%',
            flex: 1,
            fieldDefaults: {
              labelSeparator: '',
            },
          },
          items: [
            {
              xtype: 'fieldcontainer',
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'fieldcontainer',
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'ORDER_NO',
                          itemId: 'tf_OREDER_NO',
                          fieldLabel: replaceLocale('수주번호'),
                          readOnly: true,
                          readOnlyCls: 'fieldReadOnlyCls',
                          editable: false,
                        },
                        {
                          xtype: 'textfield',
                          name: 'ORDER_HISTNO',
                          itemId: 'ORDER_HISTNO',
                          hidden: true,
                        },
                        {
                          xtype: 'textfield',
                          name: 'ORDER_SEQNO',
                          itemId: 'ORDER_SEQNO',
                          hidden: true,
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'CUSTOMER_NAME',
                          itemId: 'tf_CUSTOMER_NAME',
                          fieldLabel: replaceLocale('거래처'),
                          editable: false,
                          readOnly: true,
                          readOnlyCls: 'fieldReadOnlyCls',
                        },
                        {
                          xtype: 'textfield',
                          name: 'CUSTOMER_CODE',
                          itemId: 'tf_CUSTOMER_CODE',
                          hidden: true,
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'fieldcontainer',
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'ITEM_CODE',
                          itemId: 'tf_MATERIAL_CODE',
                          fieldLabel: replaceLocale('품목코드'),
                          editable: false,
                          readOnly: true,
                          readOnlyCls: 'fieldReadOnlyCls',
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'MATERIAL_NAME',
                          itemId: 'tf_MATERIAL_NAME',
                          fieldLabel: replaceLocale('품목명'),
                          editable: false,
                          readOnly: true,
                          readOnlyCls: 'fieldReadOnlyCls',
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'fieldcontainer',
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'MATERIAL_SPEC',
                          itemId: 'tf_MATERIAL_SPEC',
                          fieldLabel: replaceLocale('규격'),
                          editable: false,
                          readOnly: true,
                          readOnlyCls: 'fieldReadOnlyCls',
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  items: [
    {
      xtype: 'gridpanel',
      title: replaceLocale('표준 BOM 내역'),
      itemId: 'gridBomList',
      flex: 1,
      scrollable: true,
      bind: {
        store: '{storeBomList}',
      },
      //   selModel: 'cellmodel',
      columnLines: true,
      tools: [
        {
          xtype: 'textfield',
          itemId: 'tf_Search',
          fieldLabel: '통합검색',
          emptyText: '구성품코드, 구성품명, 규격',
          flex: 2,
          inputType: 'search',
          //  checkChangeBuffer: 300,
          enableKeyEvents: true,
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('선택'),
          dataIndex: 'SELECT',
        },
        {
          text: replaceLocale('레' + '<br>벨'),
          dataIndex: 'BOM_LEVEL',
          width: 40,
          align: 'center',
        },
        {
          text: replaceLocale('구성품' + '<br>코드'),
          dataIndex: 'MAT_CODE', // CHILD_CODE
          align: 'center',
          width: 80,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('구성품명'),
          dataIndex: 'MATERIAL_NAME',
          width: 160,
        },
        {
          text: replaceLocale('규격'),
          dataIndex: 'MATERIAL_SPEC',
          width: 200,
        },
        {
          text: replaceLocale('제조사'),
          dataIndex: 'CUSTOMER_NAME',
          width: 100,
        },
        {
          text: replaceLocale('Part No'),
          dataIndex: 'PART_NO',
          width: 100,
        },
        {
          text: replaceLocale('단' + '<br>위'),
          dataIndex: 'UNIT_NAME',
          align: 'center',
          width: 50,
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('단위' + '<br>소요량'),
          dataIndex: 'MAT_QTY',
          format: '#,000.000',
          editor: null,
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('현재고량' + '<br>(CNT)'),
          dataIndex: 'NOW_QTY1',
          format: '#,000.0',
          editor: null,
          renderer: function (value, meta, record) {
            meta.tdStyle = 'font-weight:bold;';
            return Ext.util.Format.number(value, '#,000.0');
          },
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('현재고량' + '<br>(CA)'),
          dataIndex: 'NOW_QTY2',
          format: '#,000.0',
          editor: null,
        },
      ],
    },
    {
      width: 50,
      itemId: 'multiBtn',
      layout: { type: 'vbox', align: 'center', pack: 'center' },
      style: 'border-left:1px solid #eee;border-right:1px solid #eee;',
      items: [
        {
          xtype: 'button',
          itemId: 'btn_Right',
          iconCls: 'x-fa fa-angle-right',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_DoubleRight',
          margin: '5 0 20 0',
          iconCls: 'x-fa fa-angle-double-right',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_Left',
          margin: '5 0 0 0',
          iconCls: 'x-fa fa-angle-left',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_DoubleLeft',
          margin: '5 0 0 0',
          iconCls: 'x-fa fa-angle-double-left',
          ui: 'btnCls_other2',
        },
      ],
    },
    {
      xtype: 'gridpanel',
      title: replaceLocale('K/D 납품 선택내역'),
      itemId: 'gridCntList',
      margin: '0 0 0 10',
      scrollable: true,
      flex: 1,
      bind: {
        store: '{storeCntList}',
      },
      // selModel: 'cellmodel',
      columnLines: true,
      tools: [
        {
          xtype: 'button',
          ui: 'btnCls_other2',
          itemId: 'btn_Recent',
          margin: '0 5 0 0',
          text: replaceLocale('최근 k/d납품내역'),
        },
        {
          xtype: 'button',
          ui: 'btnCls_other2',
          itemId: 'btn_Apply',
          text: replaceLocale('저장'),
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('삭제'),
          dataIndex: 'DELETE',
        },
        {
          text: replaceLocale('구성품' + '<br>코드'),
          dataIndex: 'MAT_CODE',
          align: 'center',
          width: 80,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('품목계정'),
          dataIndex: 'MATERIAL_FLAG_NAME',
          align: 'center',
          width: 70,
        },
        {
          text: replaceLocale('구성품명'),
          dataIndex: 'MATERIAL_NAME',
          width: 160,
        },
        {
          text: replaceLocale('규격'),
          dataIndex: 'MATERIAL_SPEC',
          width: 200,
        },
        {
          text: replaceLocale('제조사'),
          dataIndex: 'MANUFACTORY',
          width: 100,
        },
        {
          text: replaceLocale('Part No'),
          dataIndex: 'PART_NO',
          width: 100,
        },
        {
          text: replaceLocale('단' + '<br>위'),
          dataIndex: 'UNIT_NAME',
          align: 'center',
          width: 50,
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('단위' + '<br>소요량'),
          dataIndex: 'MAT_QTY',
          format: '#,000.000',
          editor: null,
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('현재고량' + '<br>(CNT)'),
          dataIndex: 'NOW_QTY1',
          format: '#,000.0',
          editor: null,
          renderer: function (value, meta, record) {
            meta.tdStyle = 'font-weight:bold;';
            return Ext.util.Format.number(value, '#,000.0');
          },
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('현재고량' + '<br>(CA)'),
          dataIndex: 'NOW_QTY2',
          format: '#,000.0',
          editor: null,
        },
      ],
    },
  ],
  bbar: {
    ui: 'footer',
    items: [
      '->',
      {
        xtype: 'button',
        text: replaceLocale('닫기'),
        ui: 'btnCls_other5',
        listeners: {
          click: function (btn) {
            btn.up('window').close();
          },
        },
      },
    ],
  },
});
