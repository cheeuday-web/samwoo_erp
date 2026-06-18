/***************************************************************************
 * 프로그램명 : 구매자재>재고관리>BOM별 가용재고현황
 * 파  일  명 : WMA625.js
 * 작  성  자 : 김정홍 
 * 작  성  일 : 2025.01.06
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 
 *       

 * 설      명 : BOM별 가용재고현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WMA600.WMA625', {
  //WMA625 view 정의
  extend: 'Ext.panel.Panel',
  xtype: 'WMA625',
  controller: 'WMA625_CT',
  viewModel: {
    type: 'WMA625_ST',
  },
  layout: {
    type: 'hbox',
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
          layout: {
            type: "vbox",
            align: "stretch",
          },
          items: [
            {
              xtype: 'fieldcontainer',
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'button',
                  ytype: true,
                  text: '검색어',
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  menu: {
                    plain: true,
                    defaults: {
                      padding: '5 0 0 0',
                    },
                    items: [
                      {
                        xtype: 'textfield',
                        itemId: 'tf_MaterialCode',
                        emptyText: replaceLocale('품목코드검색'),
                        autoEl: {
                          'data-qtip': '품목코드검색',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_MaterialName',
                        emptyText: replaceLocale('품목명검색'),
                        autoEl: {
                          'data-qtip': '품목명검색',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_MaterialSpec',
                        emptyText: replaceLocale('규격검색'),
                        autoEl: {
                          'data-qtip': '규격검색',
                        },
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
                  text: '선택사항',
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
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cboMatCataGbn',
                        emptyText: replaceLocale('품목계정'),
                        autoEl: {
                          'data-qtip': '품목계정',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_01}',
                        },
                        forceSelection: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'ITEM_KIND1',
                        emptyText: replaceLocale('대분류'),
                        autoEl: {
                          'data-qtip': '대분류',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_02}',
                        },
                        forceSelection: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'ITEM_KIND2',
                        emptyText: replaceLocale('중분류'),
                        autoEl: {
                          'data-qtip': '중분류',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_03}',
                        },
                        forceSelection: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'ITEM_KIND3',
                        emptyText: replaceLocale('소분류'),
                        autoEl: {
                          'data-qtip': '소분류',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_04}',
                        },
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
                            text: '적용하기',
                          },
                          '->',
                          {
                            xtype: 'button',
                            itemId: 'btn_OptionReset',
                            ui: 'btnCls_other3',
                            text: '초기화',
                          },
                        ],
                      },
                    ],
                  },
                },
                {
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Search",
                  fieldLabel: "품목통합검색",
                  labelWidth: 70,
                  flex: 1,
                  emptyText: "계정, 품목코드, 품목명, 규격, 제조사",
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: "x-form-clear-trigger",
                      handler: "onClearTriggerClick",
                      hidden: true,
                    },
                  },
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
      excelTitle: '품목',
      itemId: 'grid_Material',
      flex: 1,
      bind: {
        store: '{gridStore_Material}',
      },
      split: true, //크기 수동 조정

      stateful: true,
      stateId:
        'WMA625_grid_Material_V1' +
        window.sessionStorage.getItem('loginFlagUser'),
      columns: [
        {
          xtype: 'rownumberer',
          text: replaceLocale('No'),
        },

        {
          xtype: 'checkcolumn',
          dataIndex: 'BOM_FLAG',
          text: replaceLocale('표준<br/>BOM'),
          disabled: true,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'NOW_QTY',
          text: replaceLocale('현재고량'),
          renderer: 'onRenderer',
          format: '0,000',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'STANDARD_PRICE',
          text: replaceLocale('기준 단가'),
          renderer: 'onRenderer',
          format: '0,000',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_CODE',
          align: 'center',
          text: replaceLocale('품목코드'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_NAME',
          text: replaceLocale('품목명'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('규격'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MANUFACTORY',
          text: replaceLocale('제조사'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PART_NO',
          text: replaceLocale('Part No'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'UNIT_NAME',
          align: 'center',
          text: replaceLocale('단위'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ACDFNM',
          align: 'center',
          text: replaceLocale('품목계정'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PLANT_NAME',
          align: 'center',
          text: replaceLocale('사업장'),
        },
      ],
    },
    {
      xtype: 'panel',
      layout: {
        type: 'hbox',
        align: 'stretch',
      },
      flex: 2,
      items: [
        {
          xtype: 'gridpanel',
          itemId: 'grid_02',
          margin: '0 5 0 0',
          flex: 2,
          padding: '0 10 10 10',
          bind: {
            store: '{gridStore_02}',
          },
          stateful: true,
          stateId:
            'WMA625_grid_02_V1' +
            window.sessionStorage.getItem('loginFlagUser'),
          tbar: [
            {
              xtype: 'displayfield',
              itemId: 'display_BOM_Count',
              value: '',
              margin: '0 0 -8 0',
            },
            '->',
            {
              xtype: 'button',
              itemId: 'btn_Open_WMA622',
              text: replaceLocale('재고조회'),
              ui: 'btnCls_other2',
              handler: function () {
                var Open_WMA622 = Ext.create(
                  'iPlusERP.view.MA.WMA600.WMA622_VW',
                  {}
                );
                Open_WMA622.showWindowFlag = true;

                var Window = Ext.create('Ext.window.Window', {
                  title: '재고현황',
                  width: '80%',
                  height: '80%',
                  layout: 'fit',
                  items: [Open_WMA622],
                });

                Window.show();
              },
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
              text: replaceLocale('No'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'BOM_LEVEL',
              align: 'center',
              width: 50,
              text: replaceLocale('레벨'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'CHILD_CODE',
              align: 'center',
              text: replaceLocale('구성품코드'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'BOM_FLAG_NAME',
              align: 'center',
              text: replaceLocale('구성품구분'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_FLAG_NAME',
              align: 'center',
              text: replaceLocale('품목계정'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_NAME',
              text: replaceLocale('구성품명'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_SPEC',
              text: replaceLocale('규격'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PART_NO',
              text: replaceLocale('Part NO'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'UNIT_NAME',
              align: 'center',
              text: replaceLocale('단위'),
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'NOW_QTY',
              text: replaceLocale('현재고량'),
              format: '0,000.00',
              renderer: 'onRenderer',
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'NEED_QUANTITY',
              text: replaceLocale('단위소요량'),
              format: '0,000.000',
            },

            {
              xtype: 'numbercolumn',
              dataIndex: 'UNIT_WEIGHT',
              text: replaceLocale('단중(g/EA)'),
              format: '0,000.000',
              renderer: 'onRenderer',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'CUSTOMER_NAME',
              text: replaceLocale('구매거래처<br/>(기본)'),
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'INPUT_UPRICE',
              text: replaceLocale('구매단가'),
              format: '0,000.00',
              renderer: 'onRenderer',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'ETC',
              text: replaceLocale('비고'),
            },
            {
              xtype: 'checkcolumn',
              dataIndex: 'DELETE_FLAG',
              text: replaceLocale('삭제<br/>여부'),
            },
          ],
        },
      ],
    },
  ],
});
