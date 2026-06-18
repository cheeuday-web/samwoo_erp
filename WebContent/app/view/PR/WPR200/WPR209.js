/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주진행 집계
 * 파  일  명 : WPR209
 * 작  성  자 : 김기형
 * 작  성  일 : 2025.01.09
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 외주진행 집계 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR209', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR209',

  controller: 'WPR209',
  viewModel: {
    type: 'WPR209',
  },

  layout: {
    type: 'vbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],

  tbar: [
    {
      xtype: 'fieldset',
      itemId: 'fs_DetailSearch',
      flex: 1,
      title: replaceLocale('상세검색'),
      collapsible: true,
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
          layout: 'hbox',
          defaults: {
            margin: '0 5 5 0',
          },
          items: [
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('기준월'),
              layout: 'hbox',
              width: 250,
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'button',
                  itemId: 'btn_ArrowLeft',
                  iconCls: 'x-fa fa-angle-left fa-2x',
                },
                {
                  xtype: 'datefield',
                  itemId: 'df_year',
                  fieldStyle: 'text-align:center;',
                  format: 'Y',
                  width: 80,
                  value: new Date(),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'button',
                  itemId: 'btn_ArrowRight',
                  iconCls: 'x-fa fa-angle-right fa-2x',
                },
              ],
            },
            {
              xtype: 'button',
              text: replaceLocale('선택사항'),
              iconAlign: 'right',
              ui: 'btnCls_other3',
              ytype: true,
              menu: {
                plain: true,
                defaults: {
                  padding: '5 0 0 0',
                },
                items: [
                  {
                    xtype: 'tagfield',
                    itemId: 'cboPlant',
                    emptyText: replaceLocale('사업장'),
                    autoEl: {
                      'data-qtip': '사업장',
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{storeCombo_Plant}',
                    },
                    // value: ['001'],
                    publishes: 'value',
                    editable: true,
                    forceSelection: true,
                    filterPickList: true,
                  },
                  {
                    xtype: 'tagfield',
                    itemId: 'cbo_MaterialFlag',
                    emptyText: replaceLocale('수주구분'),
                    inputAttrTpl: '수주구분',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{storeCombo_OrderGbn}',
                    },
                    publishes: 'value',
                    editable: true,
                    forceSelection: true,
                    filterPickList: true,
                  },
                  {
                    xtype: 'toolbar',
                    padding: '5 0',
                    items: [
                      {
                        xtype: 'button',
                        itemId: 'btn_OptionApply',
                        ui: 'btnCls_other2',
                        text: replaceLocale('적용하기'),
                      },
                      '->',
                      {
                        xtype: 'button',
                        itemId: 'btn_OptionReset',
                        ui: 'btnCls_other3',
                        text: replaceLocale('초기화'),
                      },
                    ],
                  },
                ],
              },
            },
            {
              xtype: 'tbspacer',
              flex: 1,
            },
            {
              xtype: 'textfield',
              itemId: 'tf_Search',
              fieldLabel: '통합검색',
              emptyText: '폼목코드, 품목명, 규격',
              flex: 2,
              inputType: 'search',
              checkChangeBuffer: 300,
              enableKeyEvents: true,
            },
          ],
        },
      ],
    },
  ],

  items: [
    {
      xtype: 'tabpanel',
      flex: 1,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'gridpanel',
          title: replaceLocale('사업장 품목별'),
          itemId: 'gridOutOrder',
          flex: 1,
          bind: {
            store: '{gridStoreOutOrder}',
          },
          columnLines: true,
          stateful: true,
          stateId:
            'WPR209_gridOutOrder_V1' +
            window.sessionStorage.getItem('loginFlagUser'),
          viewConfig: {
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            stripeRows: false,
            enableTextSelection: true,
            getRowClass: function (record) {
              if (record.get('T_NO') == '3') {
                return 'WPR209_RowClass03';
              } else if (record.get('T_NO') == '2') {
                if (record.get('VIEW_GBN') == '0') {
                  return 'WPR209_RowClass02_2';
                } else {
                  return 'WPR209_RowClass02';
                }
              } else {
                if (record.get('VIEW_GBN') == '0') {
                  return 'WPR209_RowClass04';
                }
              }
            },
          },
          columns: [
            {
              dataIndex: 'PLANT_NAME',
              align: 'center',
              text: replaceLocale('사업장'),
            },
            {
              dataIndex: 'ITEM_CODE',
              align: 'center',
              text: replaceLocale('품목코드'),
            },
            {
              dataIndex: 'MATERIAL_NAME',
              text: replaceLocale('품목명'),
              width: 200,
            },
            {
              dataIndex: 'MATERIAL_SPEC',
              text: replaceLocale('규격'),
              width: 200,
            },
            {
              dataIndex: 'VIEW_GBN_NAME',
              align: 'center',
              text: replaceLocale('구분'),
            },
            {
              text: replaceLocale('합계'),
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('수량'),
                  dataIndex: 'TOTAL_QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액'),
                  dataIndex: 'TOTAL_AMOUNT',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
