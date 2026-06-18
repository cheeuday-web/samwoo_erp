Ext.define('iPlusERP.view.CO.WCO310.WCO314_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO314_VW',
  requires: [
    'iPlusERP.controller.CO.WCO310.WCO314_CT',
    'iPlusERP.store.CO.WCO310.WCO314_ST',
  ],
  controller: 'WCO314_CT',
  viewModel: {
    type: 'WCO314_ST',
  },
  layout: 'fit',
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
            type: 'vbox',
            align: 'stretch',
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
                        xtype: 'combobox',
                        itemId: 'combo_01',
                        emptyText: '품목계정',
                        autoEl: {
                          'data-qtip': '품목계정',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_01}',
                        },
                        // value: '1120802',
                        editable: true,
                        forceSelection: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'combo_02',
                        emptyText: '대분류',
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
                        itemId: 'combo_03',
                        emptyText: '중분류',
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
                        itemId: 'combo_04',
                        emptyText: '소분류',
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
                        xtype: 'combobox',
                        itemId: 'combo_05',
                        emptyText: '사용구분',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_05}',
                        },
                        autoEl: {
                          'data-qtip': '사용구분',
                        },
                        forceSelection: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cbf_PLANT',
                        emptyText: '사업장',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_Plant}',
                        },
                        autoEl: {
                          'data-qtip': '사업장',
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
                            iconCls: 'x-fas fa-sync-alt',
                            text: '초기화',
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
                  flex: 2,
                  inputType: 'search',
                  emptyText: '품목코드, 품목명, 규격, 제조사',
                  enableKeyEvents: true,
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
      itemId: 'grid_01',
      flex: 1,
      title: '자재마스터 현황',
      bind: {
        store: '{store_01}',
      },
      stateful: true,
      stateId:
        'WCO314_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
      viewConfig: {
        emptyText: '<center>데이터가 없습니다.</center>',
        getRowClass: function (record) {
          return record.get('DELETE_FLAG') == '0' ? '' : 'RowFontColor1';
        },
      },
      tools: [
        {
          xtype: 'button',
          itemId: 'btn_Move_WCO312_VW',
          text: '자재마스터로 바로가기',
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
          text: 'No',
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'center',
          dataIndex: 'MATERIAL_FLAG_NAME',
          text: '품목<br>계정',
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_KIND_NAME1',
          width: 60,
          text: '대분류',
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_KIND_NAME2',
          width: 60,
          text: '중분류',
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_KIND_NAME3',
          width: 60,
          text: '소분류',
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_CODE',
          text: '품목코드',
          align: 'center',
          width: 200,
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_NAME',
          text: '품목명',
          width: 200,
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          width: 200,
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PART_NO',
          text: 'Part No',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MANUFACTORY',
          text: '제조사',
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          align: 'center',
          width: 40,
          dataIndex: 'UNIT_NAME',
          text: '단위',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'UNIT_WEIGHT',
          text: replaceLocale('단중'),
          width: 40,
        },
        {
          xtype: 'numbercolumn',
          style: 'text-align:center;',
          align: 'end',
          dataIndex: 'SAFE_INVOICE',
          text: '안전재고',
        },

        {
          xtype: 'numbercolumn',
          style: 'text-align:center;',
          align: 'end',
          dataIndex: 'LEAD_TIME',
          format: '0,000',
          text: '구매소요일',
        },
        {
          xtype: 'checkcolumn',
          text: '표준<br>BOM',
          dataIndex: 'BOM_FLAG',
          disabled: true,
          width: 70,
        },
        {
          xtype: 'gridcolumn',
          text: '내/외자',
          align: 'center',
          width: 100,
          dataIndex: 'FLOWINOUT',
          renderer: 'onRenderer_FLOWINOUT',
        },
        {
          xtype: 'gridcolumn',
          text: '안전재고 미달<br>팝업알림',
          align: 'center',
          width: 120,
          dataIndex: 'SAFE_INVOICE_CALL_FLAG',

          renderer: function (value, meta, record) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
          ) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          text: '검사<br>여부',
          align: 'center',
          width: 50,
          dataIndex: 'INSPECTFLAG',
          renderer: function (value, meta, record) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
          ) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          text: '단종<br>여부',
          align: 'center',
          width: 50,
          dataIndex: 'NOT_PUR_FLAG',
          renderer: function (value, meta, record) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
          ) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
        },
        {
          xtype: 'datecolumn',
          style: 'text-align:center;',
          minWidth: 100,
          dataIndex: 'NOT_PUR_PLAN_DATE',
          text: '단종예정일',
        },
        {
          xtype: 'datecolumn',
          style: 'text-align:center;',
          minWidth: 100,
          dataIndex: 'NOT_PUR_DATE',
          text: '단종일',
        },
        {
          xtype: 'gridcolumn',
          text: 'LOT관리<br>여부',
          align: 'center',
          width: 100,
          dataIndex: 'LOT_FLAG',
          renderer: function (value, meta, record) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
          ) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          text: '재고<br>관리',
          align: 'center',
          width: 100,
          dataIndex: 'STOCK_USE_FLAG',
          renderer: function (value, meta, record) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
          ) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          text: '수불<br>관리',
          align: 'center',
          width: 100,
          dataIndex: 'SUBUL_USE_FLAG',
          renderer: function (value, meta, record) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
          ) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          dataIndex: 'ETC',
          text: '비고',
        },
        {
          xtype: 'gridcolumn',
          text: '사업장',
          width: 60,
          dataIndex: 'PLANT_NAME',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'LOCATION',
          text: 'Location',
          width: 120,
        },
        {
          xtype: 'gridcolumn',
          align: 'center',
          dataIndex: 'OPMAN_NAME',
          text: '최종등록자',
          width: 80,
        },
        {
          xtype: 'datecolumn',
          align: 'center',
          width: 120,
          dataIndex: 'OPTIME',
          format: 'Y-m-d H:i:s',
          text: '최종변경일시',
        },
      ],
    },
  ],
});
