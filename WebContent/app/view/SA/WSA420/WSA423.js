/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 표준단가대비 제조원가
 * 파  일  명 : WSA423
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 표준단가대비 제조원가 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA420.WSA423', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA423',

  controller: 'WSA423',
  viewModel: 'WSA423',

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
              fieldLabel: replaceLocale('비교년월'),
              layout: 'hbox',
              width: 300,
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
                  format: 'Y-m',
                  width: 113,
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
              text: replaceLocale('검색어'),
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              ytype: true,
              menu: {
                plain: true,
                defaults: {
                  padding: '5 0 0 0',
                },
                items: [
                  {
                    xtype: 'textfield',
                    itemId: 'SearchMaterialCode',
                    emptyText: replaceLocale('품목코드'),
                    autoEl: {
                      'data-qtip': replaceLocale('품목코드'),
                    },
                    inputType: 'search',
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'SearchMaterialName',
                    emptyText: replaceLocale('품목명'),
                    autoEl: {
                      'data-qtip': replaceLocale('품목명'),
                    },
                    inputType: 'search',
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'SearchMaterialSpec',
                    emptyText: replaceLocale('규격'),
                    autoEl: {
                      'data-qtip': replaceLocale('규격'),
                    },
                    inputType: 'search',
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'toolbar',
                    padding: '5 0',
                    items: [
                      {
                        xtype: 'button',
                        itemId: 'btn_Search',
                        ui: 'btnCls_other2',
                        text: '검색',
                      },
                      '->',
                      {
                        xtype: 'button',
                        itemId: 'btn_SearchReset',
                        ui: 'btnCls_other3',
                        text: '초기화',
                      },
                    ],
                  },
                ],
              },
            },
            {
              xtype: 'button',
              text: replaceLocale('선택사항'),
              iconAlign: 'right',
              // iconCls: 'x-7a fa-caret-down',
              ui: 'btnCls_other3',
              ytype: true,
              menu: {
                plain: true,
                defaults: {
                  padding: '5 0 0 0',
                },
                items: [
                  {
                    xtype: 'combo',
                    itemId: 'cbf_MAT_GBN',
                    emptyText: replaceLocale('계정분류'),
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{cboStore_MAT_GBN}',
                    },
                    autoEl: {
                      'data-qtip': replaceLocale('계정분류'),
                    },
                    inputType: 'search',
                    value: '1120402',
                    editable: true,
                    forceSelection: true,
                  },
                  {
                    xtype: 'combo',
                    itemId: 'cboPlant',
                    emptyText: replaceLocale('사업장'),
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{cboStore_Plant}',
                    },
                    autoEl: {
                      'data-qtip': replaceLocale('사업장'),
                    },
                    inputType: 'search',
                    editable: true,
                    forceSelection: true,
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
              xtype: 'checkboxfield',
              itemId: 'cbf_SPRICE_NCF',
              boxLabel: replaceLocale('표준단가 미확정 품목 제외'),
              checked: true,
            },
            {
              xtype: 'button',
              itemId: 'btn_OptionAllReset',
              text: replaceLocale('옵션 초기화'),
              iconCls: 'fas fa-sync',
              ui: 'btnCls_other3',
            },
            {
              xtype: 'tbspacer',
              flex: 1,
            },
            {
              xtype: 'textfield',
              itemId: 'tf_Search',
              fieldLabel: replaceLocale('통합검색'),
              emptyText: replaceLocale('품목코드, 품목명, 규격으로 검색'),
              width: 400,
              checkChangeBuffer: 300,
              inputType: 'search',
              enableKeyEvents: true,
            },
          ],
        },
      ],
    },
  ],

  items: [
    {
      xtype: 'gridpanel',
      title: replaceLocale('품목 현황'),
      itemId: 'grid_Material',
      height: 350,
      bind: {
        store: '{storeMaterialItem}',
      },
      ui: 'panelCls00',
      // collapsible: true,
      stateful: true,
      stateId:
        'WSA423_grid_Material_V9' +
        window.sessionStorage.getItem('loginFlagUser'),
      // tools: [
      //   {
      //     xtype: 'button',
      //     text: replaceLocale('제조원가검증처리'),
      //     itemId: 'btnConfirm',
      //     ui: 'btnCls_other2',
      //     listeners: {
      //       click: 'onConfirm',
      //     },
      //   },
      // ],
      tbar: [
        {
          xtype: 'displayfield',
          value:
            '<i class="fas fa-info-circle"></i> ' +
            replaceLocale(
              '엑셀 버튼을 클릭하여 제조원가 내역서를 리포팅 할 수 있습니다.',
            ),
          fieldStyle: 'color:red',
          margin: '0 0 -4 0',
        },
        '->',
        {
          xtype: 'button',
          text: replaceLocale('제조원가검증처리'),
          itemId: 'btnConfirm',
          ui: 'btnCls_other2',
          listeners: {
            click: 'onConfirm',
          },
        },
      ],
      // plugins: [
      //     {
      //         ptype: 'gridexporter'
      //     },
      //     {
      //         ptype: 'gridfilters'
      //     },
      //     {
      //         ptype: 'rowwidget',
      //         onWidgetAttach: 'onWidgetAttach',
      //         widget: {
      //             xtype: 'tabpanel',
      //             items: [
      //                 {
      //                     title: replaceLocale('제조원가 내역서'),
      //                     layout: {
      //                         type: 'vbox',
      //                         align: 'stretch'
      //                     },
      //                     items: [
      //                         {
      //                             xtype: 'grid',
      //                             title: replaceLocale('(1)재료비'),
      //                             ui: 'light',
      //                             bind: {
      //                                 store: '{storeMaterialItemSub1}'
      //                             },
      //                             columns: [
      //                                 {
      //                                     text: replaceLocale('레벨'),
      //                                     align: 'center',
      //                                     width: 45,
      //                                     dataIndex: 'BOM_LEVEL'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('구성품코드'),
      //                                     align: 'center',
      //                                     dataIndex: 'CHILD_CODE'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('구성품구분'),
      //                                     align: 'center',
      //                                     dataIndex: 'BOM_FLAG_NAME'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('품목계정'),
      //                                     align: 'center',
      //                                     dataIndex: 'MATERIAL_FLAG_NAME'
      //                                 },
      //                                 {
      //                                     xtype: 'checkcolumn',
      //                                     text: replaceLocale('Sub Assy'),
      //                                     width: 75,
      //                                     dataIndex: 'SUB_ASSY_FLAG',
      //                                     disabled: true
      //                                 },
      //                                 {
      //                                     text: replaceLocale('구성품명'),
      //                                     width: 200,
      //                                     dataIndex: 'MATERIAL_NAME'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('규격'),
      //                                     width: 200,
      //                                     dataIndex: 'MATERIAL_SPEC'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('제조사'),
      //                                     dataIndex: 'MANUFACTORY'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('Part No'),
      //                                     dataIndex: 'PART_NO'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('국산/외산'),
      //                                     align: 'center',
      //                                     width: 80,
      //                                     dataIndex: 'ORIGIN_GBN'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('원산지'),
      //                                     align: 'center',
      //                                     width: 80,
      //                                     dataIndex: 'ORIGIN_GBN'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('단위'),
      //                                     width: 80,
      //                                     align: 'center',
      //                                     dataIndex: 'UNIT_NAME'
      //                                 },
      //                                 {
      //                                     xtype: 'numbercolumn',
      //                                     text: replaceLocale('소요량'),
      //                                     width: 80,
      //                                     dataIndex: 'NEED_QUANTITY'
      //                                 },
      //                                 {
      //                                     xtype: 'numbercolumn',
      //                                     text: replaceLocale('단중'),
      //                                     dataIndex: 'UNIT_WEIGHT'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('거래처'),
      //                                     dataIndex: 'CUSTOMER_NAME'
      //                                 },
      //                                 {
      //                                     xtype: 'numbercolumn',
      //                                     text: replaceLocale('구매단가'),
      //                                     dataIndex: 'INPUT_UPRICE'
      //                                 },
      //                                 {
      //                                     xtype: 'numbercolumn',
      //                                     text: replaceLocale('후가공단가'),
      //                                     dataIndex: 'AF_INPUT_UPRICE'
      //                                 },
      //                                 {
      //                                     xtype: 'numbercolumn',
      //                                     text: replaceLocale('단가(구매+후가공)'),
      //                                     width: 125,
      //                                     dataIndex: 'PRICE'
      //                                 },
      //                                 {
      //                                     xtype: 'numbercolumn',
      //                                     text: replaceLocale('금액(소요량*단가)'),
      //                                     width: 125,
      //                                     dataIndex: 'AMOUNT'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('비고'),
      //                                     dataIndex: 'ETC'
      //                                 },
      //                                 {
      //                                     text: replaceLocale('단가등록자'),
      //                                     align: 'center',
      //                                     dataIndex: 'BASE_NAME'
      //                                 },
      //                                 {
      //                                     xtype: 'datecolumn',
      //                                     text: replaceLocale('단가등록일'),
      //                                     dataIndex: 'OPTIME'
      //                                 },
      //                                 {
      //                                     xtype: 'checkcolumn',
      //                                     text: replaceLocale('삭제여부'),
      //                                     width: 70,
      //                                     dataIndex: 'DELETE_FLAG',
      //                                     disabled: true
      //                                 }
      //                             ]
      //                         },
      //                         {
      //                             xtype: 'grid',
      //                             title: replaceLocale('(2)조립비용'),
      //                             ui: 'light',
      //                             bind: {
      //                                 store: '{storeMaterialItemSub2}'
      //                             },
      //                             columns: [
      //                                 {
      //                                     text: replaceLocale('공정순서')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('품목코드')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('공정명')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('공정생산품명')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('규격')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('작업장')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('단위')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('단위소요일')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('외주공정')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('최종공정')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('공수(sec)')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('임율(원/sec)')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('사내임율(원/sec)')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('조립비(원)')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('최종등록자')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('최종등록일')
      //                                 }
      //                             ]
      //                         },
      //                         {
      //                             xtype: 'grid',
      //                             title: replaceLocale('(3)기타노무비'),
      //                             ui: 'light',
      //                             bind: {
      //                                 store: '{storeMaterialItemSub3}'
      //                             },
      //                             columns: [
      //                                 {
      //                                     text: replaceLocale('항목명')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('공수(sec)')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('임율(원/sec)')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('금액(원)')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('최종등록자')
      //                                 },
      //                                 {
      //                                     text: replaceLocale('최종등록일')
      //                                 }
      //                             ]
      //                         }
      //                     ]
      //                 },
      //                 {
      //                     title: replaceLocale('출고단가 이력')
      //                 }
      //             ]
      //         }
      //     }
      // ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          text: replaceLocale('품목코드'),
          dataIndex: 'MATERIAL_CODE',
          align: 'center',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('품목명'),
          dataIndex: 'MATERIAL_NAME',
          width: 200,
        },
        {
          text: replaceLocale('규격'),
          dataIndex: 'MATERIAL_SPEC',
          width: 200,
        },
        {
          text: replaceLocale('제조사'),
          dataIndex: 'MANUFACTORY',
          hidden: true,
        },
        {
          text: replaceLocale('Part No'),
          dataIndex: 'PART_NO',
        },
        {
          text: replaceLocale('단위'),
          dataIndex: 'UNIT_NAME',
          width: 70,
          align: 'center',
        },
        {
          text: replaceLocale('제조원가(현재)'),
          columns: [
            {
              xtype: 'numbercolumn',
              text:
                replaceLocale('재료비') +
                '<br>' +
                replaceLocale('(후가공포함)'),
              dataIndex: 'LABOR_COST',
              renderer: function (value, meta, record) {
                meta.tdStyle = 'background-color:#FFFF00;font-weight:bold;';
                return Ext.util.Format.number(value, '#,##0.##');
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('조립비'),
              dataIndex: 'LABOR_COST1',
              renderer: function (value, meta, record) {
                meta.tdStyle = 'background-color:#CC99FF;font-weight:bold;';
                return Ext.util.Format.number(value, '#,##0.##');
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('기타노무비'),
              dataIndex: 'LABOR_COST2',
              renderer: function (value, meta, record) {
                meta.tdStyle = 'background-color:#33CCCC;font-weight:bold;';
                return Ext.util.Format.number(value, '#,##0.##');
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('합계'),
              dataIndex: 'LABOR_COST_TOT',
              renderer: function (value, meta, record) {
                meta.tdStyle = 'background-color:#FF00FF;font-weight:bold;';
                return Ext.util.Format.number(value, '#,##0.##');
              },
            },
          ],
        },
        {
          text: replaceLocale('제조원가(비교)'),
          columns: [
            {
              xtype: 'numbercolumn',
              text:
                replaceLocale('재료비') +
                '<br>' +
                replaceLocale('(후가공포함)'),
              dataIndex: 'T_LABOR_COST',
              format: '0,000.##',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('조립비'),
              dataIndex: 'T_LABOR_COST1',
              format: '0,000.##',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('기타노무비'),
              dataIndex: 'T_LABOR_COST2',
              format: '0,000.##',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('합계'),
              dataIndex: 'T_LABOR_COST_TOT',
              format: '0,000.##',
            },
          ],
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('표준단가') + '<br>' + replaceLocale('미확정'),
          width: 70,
          dataIndex: 'SPRICE_NCF',
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('표준단가'),
          dataIndex: 'STANDARD_PRICE',
        },
        {
          xtype: 'numbercolumn',
          text:
            replaceLocale('표준단가대비') +
            '<br>' +
            replaceLocale('제조원가(%)'),
          dataIndex: 'PRICE_PER',
          renderer: function (value, meta, record) {
            if (value >= 100) {
              meta.tdStyle = 'color:red';
            }
            return Ext.util.Format.number(value, '0,000.##');
          },
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('최근 출고단가'),
          dataIndex: 'COST_CONFIRMER',
        },
        {
          text: replaceLocale('검증자'),
          align: 'center',
          dataIndex: 'COST_CONFIRMER_NAME',
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('검증일시'),
          dataIndex: 'COST_CONFIRM_TIME',
          width: 125,
          format: 'Y/m/d H:i',
        },
        {
          text: replaceLocale('비고'),
          dataIndex: 'SPRICE_REMARK',
        },
      ],
    },
    {
      xtype: 'splitter',
      style: 'background-color:#ccc;',
    },
    {
      xtype: 'tabpanel',
      flex: 1,
      minHeight: 300,
      items: [
        {
          title: replaceLocale('제조원가 내역서'),
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          scrollable: true,
          items: [
            {
              itemId: 'panelSum',
              title: replaceLocale('총계'),
              ui: 'panelCls04',
            },
            {
              xtype: 'grid',
              title: replaceLocale('(1)재료비'),
              ui: 'panelCls01',
              bind: {
                store: '{storeMaterialItemSub1}',
              },
              collapsible: true,
              stateful: true,
              sortableColumns: false,
              stateId:
                'WSA423_grid_Sub1_V4' +
                window.sessionStorage.getItem('loginFlagUser'),
              viewConfig: {
                emptyText:
                  '<center>' +
                  replaceLocale('데이터가 없습니다.') +
                  '</center>',
                enableTextSelection: true,
                getRowClass: function (record) {
                  return record.get('DELETE_FLAG') ? 'backgroudChange-red' : '';
                },
              },
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: replaceLocale('레벨'),
                  align: 'center',
                  width: 45,
                  dataIndex: 'BOM_LEVEL',
                },
                {
                  text: replaceLocale('구성품코드'),
                  align: 'center',
                  dataIndex: 'CHILD_CODE',
                },
                {
                  text: replaceLocale('구성품구분'),
                  align: 'center',
                  dataIndex: 'BOM_FLAG_NAME',
                },
                {
                  text: replaceLocale('품목계정'),
                  align: 'center',
                  dataIndex: 'MATERIAL_FLAG_NAME',
                },
                {
                  xtype: 'checkcolumn',
                  text: replaceLocale('Sub Assy'),
                  width: 75,
                  dataIndex: 'SUB_ASSY_FLAG',
                  disabled: true,
                },
                {
                  text: replaceLocale('구성품명'),
                  width: 200,
                  dataIndex: 'MATERIAL_NAME',
                },
                {
                  text: replaceLocale('규격'),
                  width: 200,
                  dataIndex: 'MATERIAL_SPEC',
                },
                {
                  text: replaceLocale('제조사'),
                  dataIndex: 'MANUFACTORY',
                },
                {
                  text: replaceLocale('Part No'),
                  dataIndex: 'PART_NO',
                },
                {
                  text: replaceLocale('국산/외산'),
                  align: 'center',
                  width: 80,
                  dataIndex: 'ORIGIN_GBN',
                },
                {
                  text: replaceLocale('원산지'),
                  align: 'center',
                  width: 80,
                  dataIndex: 'ORIGIN_GBN',
                },
                {
                  text: replaceLocale('단위'),
                  width: 80,
                  align: 'center',
                  dataIndex: 'UNIT_NAME',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('소요량'),
                  width: 80,
                  dataIndex: 'NEED_QUANTITY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('단중'),
                  dataIndex: 'UNIT_WEIGHT',
                },
                {
                  text: replaceLocale('거래처'),
                  dataIndex: 'CUSTOMER_NAME',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('구매단가'),
                  dataIndex: 'INPUT_UPRICE',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('후가공단가'),
                  dataIndex: 'AF_INPUT_UPRICE',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('단가(구매+후가공)'),
                  width: 125,
                  dataIndex: 'PRICE',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액(소요량*단가)'),
                  width: 125,
                  dataIndex: 'AMOUNT',
                  summaryType: 'sum',
                },
                {
                  text: replaceLocale('비고'),
                  dataIndex: 'ETC',
                },
                {
                  text: replaceLocale('단가등록자'),
                  align: 'center',
                  dataIndex: 'BASE_NAME',
                },
                {
                  xtype: 'datecolumn',
                  text: replaceLocale('단가등록일'),
                  dataIndex: 'OPTIME',
                },
                {
                  xtype: 'checkcolumn',
                  text: replaceLocale('삭제여부'),
                  width: 70,
                  dataIndex: 'DELETE_FLAG',
                  disabled: true,
                },
              ],
            },
            {
              xtype: 'grid',
              title: replaceLocale('(2)조립비용'),
              ui: 'panelCls02',
              bind: {
                store: '{storeMaterialItemSub2}',
              },
              collapsible: true,
              collapsed: true,
              stateful: true,
              stateId:
                'WSA423_grid_Sub2_V4' +
                window.sessionStorage.getItem('loginFlagUser'),
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  dataIndex: 'WORK_SEQ',
                  text: replaceLocale('공정순서'),
                  width: 70,
                  align: 'center',
                },
                {
                  dataIndex: 'PROD_CODE',
                  text: replaceLocale('품목코드'),
                  align: 'center',
                },
                {
                  dataIndex: 'WORK_NAME',
                  text: replaceLocale('공정명'),
                },
                {
                  dataIndex: 'MATERIAL_NAME',
                  text: replaceLocale('공정생산품명'),
                  width: 200,
                },
                {
                  dataIndex: 'MATERIAL_SPEC',
                  text: replaceLocale('규격'),
                  width: 200,
                },
                {
                  dataIndex: 'WORKCENTER_NAME',
                  text: replaceLocale('작업장'),
                  align: 'center',
                },
                {
                  dataIndex: 'UNIT_NAME',
                  text: replaceLocale('단위'),
                  width: 70,
                  align: 'center',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'REQ_QTY',
                  text: replaceLocale('단위소요량'),
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'OUT_SOURCING_FLAG',
                  width: 70,
                  text: replaceLocale('외주공정'),
                  disabled: true,
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'LAST_WORK_FLAG',
                  width: 70,
                  text: replaceLocale('최종공정'),
                  disabled: true,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'MAN_HOUR',
                  text: replaceLocale('공수(sec)'),
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'MAN_RATE',
                  text: replaceLocale('임율(원/sec)'),
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'LABOR_COST',
                  text: replaceLocale('조립비(원)'),
                  summaryType: 'sum',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'IN_MAN_RATE',
                  width: 115,
                  text: replaceLocale('사내임율(원/sec)'),
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'OUT_MAN_RATE',
                  width: 115,
                  text: replaceLocale('외주임율(원/sec)'),
                },
                {
                  dataIndex: 'CHANGE_MAN_NAME',
                  text: replaceLocale('최종등록자'),
                  align: 'center',
                },
                {
                  xtype: 'datecolumn',
                  text: replaceLocale('최종등록일'),
                  dataIndex: 'OPTIME2',
                },
              ],
            },
            {
              xtype: 'grid',
              title: replaceLocale('(3)기타노무비'),
              ui: 'panelCls03',
              bind: {
                store: '{storeMaterialItemSub3}',
              },
              collapsible: true,
              collapsed: true,
              stateful: true,
              stateId:
                'WSA423_grid_Sub3_V4' +
                window.sessionStorage.getItem('loginFlagUser'),
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  dataIndex: 'COL_NAME',
                  text: replaceLocale('기타노무비 항목명'),
                  width: 125,
                  align: 'center',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'MAN_HOUR',
                  text: replaceLocale('공수(sec)'),
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'MAN_RATE',
                  text: replaceLocale('임율(원/sec)'),
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'AMT',
                  text: replaceLocale('금액(원)'),
                  summaryType: 'sum',
                },
                {
                  dataIndex: 'CHANGE_MAN_NAME',
                  text: replaceLocale('최종등록자'),
                  align: 'center',
                },
                {
                  xtype: 'datecolumn',
                  text: replaceLocale('최종등록일'),
                  dataIndex: 'OPTIME2',
                },
              ],
            },
          ],
        },
        {
          title: replaceLocale('출고단가 이력'),
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'grid',
              flex: 1,
              bind: {
                store: '{storeMaterialItemPrice}',
              },
              stateful: true,
              stateId:
                'WSA423_grid_Price_V1' +
                window.sessionStorage.getItem('loginFlagUser'),
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: replaceLocale('수주번호'),
                  align: 'center',
                  dataIndex: 'ORDER_NO',
                  width: 120,
                },
                {
                  text: replaceLocale('거래처'),
                  width: 200,
                  dataIndex: 'CUSTOMER_NAME',
                },
                {
                  xtype: 'datecolumn',
                  text: replaceLocale('출고일'),
                  dataIndex: 'SHIPPING_DATE',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('수량'),
                  dataIndex: 'SHIPPING_QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('단가'),
                  dataIndex: 'SHIPPING_UPRICE',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
