/***************************************************************************
 * 프로그램명 : 영업관리 > 기초정보 > BOM 직접재료비 계산(후가공 포함)
 * 파  일  명 : WSA304
 * 작  성  자 : 김기형
 * 작  성  일 : 2025.09.03
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : BOM 직접재료비 계산(후가공 포함) view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA300.WSA304', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA304',

  controller: 'WSA304',
  viewModel: 'WSA304',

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
                    // disabled: true,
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
      xtype: 'fieldset',
      title: replaceLocale('참고사항'),
      items: [
        {
          xtype: 'displayfield',
          value:
            '<i class="fas fa-info-circle"></i> ' +
            replaceLocale(
              '배치방식으로 단가 계산후 표준 직접재료비 단가로 저장되어 관련화면에서 참조되어 시스템에 많은 영향을 주는 화면입니다.',
            ),
          fieldStyle: 'color:#F44336;font-weight:bold;',
        },
        {
          xtype: 'displayfield',
          value:
            '<i class="fas fa-info-circle"></i> ' +
            replaceLocale(
              '매월 1일 스케쥴러를 통해 일괄 계산되고 있습니다. 따라서 해당 화면에서는 품목 1개씩 처리할 수 있습니다.',
            ),
          fieldStyle: 'color:#F44336;font-weight:bold;',
        },
      ],
    },
    {
      flex: 1,
      layout: {
        type: 'hbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'gridpanel',
          title: replaceLocale('품목 현황'),
          itemId: 'grid_Material',
          width: 300,
          bind: {
            store: '{storeMaterialItem}',
          },
          // collapsible: true,
          stateful: true,
          stateId:
            'WSA304_grid_Material_V1' +
            window.sessionStorage.getItem('loginFlagUser'),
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
                    return Ext.util.Format.number(value, '#,##0.###');
                  },
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('조립비'),
                  dataIndex: 'LABOR_COST1',
                  renderer: function (value, meta, record) {
                    meta.tdStyle = 'background-color:#CC99FF;font-weight:bold;';
                    return Ext.util.Format.number(value, '#,##0.###');
                  },
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('기타노무비'),
                  dataIndex: 'LABOR_COST2',
                  renderer: function (value, meta, record) {
                    meta.tdStyle = 'background-color:#33CCCC;font-weight:bold;';
                    return Ext.util.Format.number(value, '#,##0.###');
                  },
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('합계'),
                  dataIndex: 'LABOR_COST_TOT',
                  renderer: function (value, meta, record) {
                    meta.tdStyle = 'background-color:#FF00FF;font-weight:bold;';
                    return Ext.util.Format.number(value, '#,##0.###');
                  },
                },
              ],
            },
            {
              xtype: 'checkcolumn',
              text:
                replaceLocale('표준단가') + '<br>' + replaceLocale('미확정'),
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
                return Ext.util.Format.number(value, '0,000.###');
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
              width: 115,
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
          collapsible: false,
        },
        {
          xtype: 'grid',
          itemId: 'grid_Sub1',
          title: replaceLocale('BOM 직접재료비(후가공포함)'),
          bind: {
            store: '{storeMaterialItemSub1}',
          },
          flex: 1,
          // collapsible: true,
          stateful: true,
          stateId:
            'WSA304_grid_Sub1_V1' +
            window.sessionStorage.getItem('loginFlagUser'),
          sortableColumns: false,
          viewConfig: {
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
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
      ],
    },
    {
      xtype: 'splitter',
      style: 'background-color:#ccc;',
    },
    {
      xtype: 'grid',
      itemId: 'gridLog',
      title: replaceLocale('표준 직접재료비 계산'),
      bind: {
        store: '{storeMaterialItemLog}',
      },
      height: 300,
      tbar: [
        {
          xtype: 'fieldset',
          flex: 1,
          title: replaceLocale('표준 제조원가 적용'),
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
                  fieldLabel: replaceLocale('적용년월'),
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
                      hidden: true,
                    },
                    {
                      xtype: 'datefield',
                      itemId: 'df_year',
                      fieldStyle: 'text-align:center;',
                      format: 'Y-m',
                      // width: 113,
                      value: new Date(),
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_ArrowRight',
                      iconCls: 'x-fa fa-angle-right fa-2x',
                      hidden: true,
                    },
                  ],
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_LastProcessor',
                  fieldLabel: replaceLocale('최종처리자'),
                  margin: '0 10 0 0 ',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'datefield',
                  itemId: 'tf_LastProcessDate',
                  fieldLabel: replaceLocale('최종처리일'),
                  margin: '0 10 0 0 ',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'numberfield',
                  itemId: 'tf_ItemCount',
                  fieldLabel: replaceLocale('품목수'),
                  margin: '0 10 0 0 ',
                  decimalPrecision: 0,
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
              ],
            },
          ],
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          text: replaceLocale('처리년월'),
          dataIndex: 'EXE_DATE',
          align: 'center',
        },
        {
          text: replaceLocale('품목수'),
          dataIndex: 'ITEM_CNT',
          align: 'center',
        },
        {
          text: replaceLocale('최종처리자'),
          dataIndex: 'BASE_NAME',
          align: 'center',
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('최종처리일'),
          dataIndex: 'DIRECT_MATERIAL_COST_OPTIME',
          format: 'Y/m/d',
          align: 'center',
        },
      ],
    },
  ],
});
