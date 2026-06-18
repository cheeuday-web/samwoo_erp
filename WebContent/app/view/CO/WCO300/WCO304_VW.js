Ext.define('iPlusERP.view.CO.WCO300.WCO304_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO304_VW',
  controller: 'WCO304_CT',
  viewModel: 'WCO304_ST',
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
                        emptyText: '품목코드',
                        autoEl: {
                          'data-qtip': '품목코드',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchMaterialName',
                        emptyText: '품목명',
                        autoEl: {
                          'data-qtip': '품목명',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchMaterialSpec',
                        emptyText: '규격',
                        autoEl: {
                          'data-qtip': '규격',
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
                        value: '1120402',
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
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        bind: {
                          store: '{storeCombo_05}',
                        },
                        autoEl: {
                          'data-qtip': '사용구분',
                        },
                        editable: true,
                        forceSelection: true,
                      },

                      {
                        xtype: 'tagfield',
                        itemId: 'cbf_PLANT',
                        emptyText: replaceLocale('사업장'),
                        autoEl: {
                          'data-qtip': '사업장',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_Plant}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      // {
                      //     xtype: 'combobox',
                      //     itemId: 'cbf_PLANT',
                      //     emptyText: '사업장',
                      //     queryMode: 'local',
                      //     displayField: 'CODE_NAME',
                      //     valueField: 'CODE_ID',
                      //     bind: {
                      //         store: '{cboStore_Plant}',
                      //     },
                      //     autoEl: {
                      //         'data-qtip': '사업장',
                      //     },
                      //     editable: true,
                      //     forceSelection: true,
                      // },
                      {
                        xtype: 'combobox',
                        itemId: 'cbo_SearchGubun',
                        emptyText: '조회구분',
                        autoEl: {
                          'data-qtip': '조회구분',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        bind: {
                          store: '{cboStore_SearchGubun}',
                        },
                        hidden: true,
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
                            // iconCls: 'x-fa fa-refresh',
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
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  emptyText: '품목코드, 품목명, 규격, 제조사',
                  inputType: 'search',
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
      itemId: 'grid_Material',
      flex: 1,
      bind: '{gridStore_Material}',
      title: replaceLocale('제품마스터 현황'),
      stateful: true,
      stateId:
        'WCO304_grid_Material_V1' +
        window.sessionStorage.getItem('loginFlagUser'),
      tools: [
        {
          xtype: 'button',
          itemId: 'btn_Move_WCO302_VW',
          text: '제품마스터로 바로가기',
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
          text: 'No',
          //					locked: true
        },
        {
          align: 'center',
          width: 50,
          dataIndex: 'MATERIAL_FLAG_NAME',
          text: '품목<br>계정',
          locked: true,
          //					exportStyle: {
          //                    	alignment: { horizontal: 'center' },
          //                    	width: 100
          //                    },
        },
        {
          dataIndex: 'ITEM_KIND_NAME1',
          width: 60,
          text: '대분류',
          locked: true,
          //					exportStyle: {
          //                    	width: 200
          //                    },
        },
        {
          dataIndex: 'ITEM_KIND_NAME2',
          width: 60,
          text: '중분류',
          //					exportStyle: {
          //                    	width: 200
          //                    },
        },
        {
          dataIndex: 'ITEM_KIND_NAME3',
          width: 60,
          text: '소분류',
          //					exportStyle: {
          //                    	width: 200
          //                    },
        },
        {
          dataIndex: 'ITEM_CODE',
          text: '품목코드',
          align: 'center',
          //					exportStyle: {
          //						alignment: { horizontal: 'center' },
          //                    	width: 120
          //                    },
        },
        {
          dataIndex: 'MATERIAL_NAME',
          text: '품목명',
          exportStyle: {
            width: 400,
          },
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          //					exportStyle: {
          //                    	width: 400
          //                    },
        },
        {
          dataIndex: 'PART_NO',
          text: 'Part No',
          //					exportStyle: {
          //                    	width: 400
          //                    },
        },
        {
          dataIndex: 'MANUFACTORY',
          text: '제조사',
          //					exportStyle: {
          //                    	width: 200
          //                    },
        },
        {
          align: 'center',
          dataIndex: 'UNIT_NAME',
          width: 50,
          text: '단위',
          //                    exportStyle: {
          //                    	alignment: { horizontal: 'center' },
          //                    	width: 100
          //                    },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SAFE_INVOICE',
          format: '0,000',
          text: '안전재고',
          //sortable: false,
          //					exportStyle: {
          //                    	alignment: { horizontal: 'right' },
          //                    	width: 140
          //                    },
        },

        {
          xtype: 'numbercolumn',
          dataIndex: 'LEAD_TIME',
          format: '0,000',
          text: '구매소요일',
          //					exportStyle: {
          //                    	alignment: { horizontal: 'right' },
          //                    	width: 140
          //                    },
        },
        {
          xtype: 'checkcolumn',
          text: '표준<br>BOM',
          align: 'center',
          dataIndex: 'BOM_FLAG',
          disabled: true,
          width: 70,
        },
        {
          text: '내/외자',
          align: 'center',
          //sortable: false,
          width: 100,
          dataIndex: 'FLOWINOUT',
          renderer: 'onRenderer_FLOWINOUT',
        },
        {
          text: '안전재고 미달<br>팝업알림',
          align: 'center',
          //sortable: false,
          //					disabled: true,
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
          text: '검사<br>여부',
          align: 'center',
          //sortable: false,
          //					disabled: true,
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
          text: '단종<br>여부',
          align: 'center',
          width: 50,
          renderer: function (value, meta, record) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
          //                    exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
          //						if( value == '0' ){
          //							return 'X';
          //						}
          //						else{
          //							return 'O';
          //						}
          //                    },
        },
        {
          xtype: 'datecolumn',
          minWidth: 100,
          dataIndex: 'NOT_PUR_PLAN_DATE',
          text: '단종예정일',
        },
        {
          xtype: 'datecolumn',
          minWidth: 100,
          dataIndex: 'NOT_PUR_DATE',
          text: '단종일',
        },
        {
          text: 'LOT관리<br>여부',
          width: 100,
          dataIndex: 'LOT_FLAG',
          renderer: function (value, meta, record) {
            if (value == '0') {
              return 'X';
            } else {
              return 'O';
            }
          },
        },
        {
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
          dataIndex: 'ETC',
          text: '비고',
        },
        {
          text: '사업장',
          width: 60,
          dataIndex: 'PLANT_NAME',
        },
        {
          align: 'center',
          dataIndex: 'OPMAN_NAME',
          text: '최종등록자',
        },
        {
          xtype: 'datecolumn',
          align: 'center',
          width: 120,
          dataIndex: 'OPTIME',
          format: 'Y-m-d H:i:s',
          text: '최종변경일시',
          exportRenderer: true,
        },
      ],
    },
    //		{
    //    		xtype: 'dataview',
    //    	    bind: '{gridStore_Material}',
    //    	    itemSelector: '.tr_itemd',
    //    	    selectedItemCls: 'tr_itemd_selectedItemCls',
    //    	    overItemCls: 'tr_itemd_overItemCls',
    //    	    flex: 1,
    //			emptyText: '<center>데이터가 없습니다.</center>',
    //    	    scrollable: true,
    //    	    tpl: [
    //    	    	'<div class="wss" style="padding:0 10px">' +
    //	    	    	'<table width="100%" border="0" cellspacing="0" cellpadding="0">' +
    //			         	'<tr>' +
    //		    	            '<th width="40" style="border-left:none;">&nbsp;</th>' +
    //		    	            '<th width="50">품목<br>계정</th>' +
    //		    	            '<th>품목명</th>' +
    //		    	            '<th>규격</th>' +
    //		    	            '<th width="60">생산부서</th>' +
    //		    	            '<th width="50">보관<br>방법</th>' +
    //		    	            '<th width="50">기본<br>단위</th>' +
    //		    	            '<th width="80">단위중량<br>(KG/EA)</th>' +
    //		    	            '<th width="80">PKG중량<br>(KG/BOX)</th>' +
    //		    	            '<th width="80">PKG수량<br>(EA/BOX)</th>' +
    //		    	            '<th width="80">PLT<br>(BOX/PALET)</th>' +
    //		    	            '<th width="80">유통기한<br>(일수)</th>' +
    //		    	            '<th width="80">유통기한<br>(달수)</th>' +
    //		    	            '<th width="80">냉동시간(H)</th>' +
    //		    	            '<th width="50">재고<br>단위</th>' +
    //		    	            '<th width="50">단가<br>단위</th>' +
    //		    	            '<th width="80">출고(수주)<br>단위</th>' +
    //		    	            '<th width="50">박스<br>단위</th>' +
    //		    	            '<th width="100">파렛트<br>단위</th>' +
    //		    	            '<th width="50">KG<br>단위</th>' +
    //		    	            '<th width="100">변환계수<br>(재고< >출고)</th>' +
    //		    	            '<th width="100">변환계수<br>(출고< >단가)</th>' +
    //		    	            '<th width="100">변환계수<br>(파렛트< >박스)</th>' +
    //		    	            '<th width="100">안전재고</th>' +
    //		    	            '<th width="80">표준단가</th>' +
    //		    	            '<th width="200">비고</th>' +
    //			            '</tr>' +
    //			            '<tpl for=".">' +
    //				            '<tr class="tr_itemd">' +
    //				                '<td align="right" style="border-left:none;">{NUM}</td>' +
    //				                '<td style="text-align:center;">{MATERIAL_FLAG_NAME}</td>' +
    //				                '<td>{MATERIAL_NAME}</td>' +
    //				                '<td>{MATERIAL_SPEC}</td>' +
    //				                '<td style="text-align:center;">{PROD_DEPT_NAME}</td>' +
    //				                '<td style="text-align:center;">{STORE_METHOD_NAME}</td>' +
    //				                '<td style="text-align:center;">{UNIT_NAME}</td>' +
    //				                '<td style="text-align:right;">{UNIT_WEIGHT}</td>' +
    //				                '<td style="text-align:right;">{PACKING_WEIGHT}</td>' +
    //				                '<td style="text-align:right;">{PACKING_EA}</td>' +
    //				                '<td style="text-align:right;">{PALET_BOX_EA}</td>' +
    //				                '<td style="text-align:right;">{EXPIRY_DAY_CNT}</td>' +
    //				                '<td style="text-align:right;">{EXPIRY_MONTH_CNT}</td>' +
    //				                '<td style="text-align:right;">{FREEZING_TIME}</td>' +
    //				                '<td style="text-align:center;">{UNIT_STORE_NAME}</td>' +
    //				                '<td style="text-align:center;">{UNIT_SALE_NAME}</td>' +
    //				                '<td style="text-align:center;">{UNIT_PURCHASE_NAME}</td>' +
    //				                '<td style="text-align:center;">{UNIT_PACKING_NAME}</td>' +
    //				                '<td style="text-align:center;">{UNIT_PALLETE_NAME}</td>' +
    //				                '<td style="text-align:center;">{UNIT_KG_NAME}</td>' +
    //				                '<td style="text-align:right;">{CONVERSION_FACTOR}</td>' +
    //				                '<td style="text-align:right;">{CONVERSION_FACTOR_OI}</td>' +
    //				                '<td style="text-align:right;">{CONVERSION_FACTOR_PK}</td>' +
    //				                '<td style="text-align:right;">{SAFE_INVOICE}</td>' +
    //				                '<td style="text-align:right;">{STANDARD_PRICE}</td>' +
    //				                '<td style="text-align:center;">{ETC}</td>' +
    //				            '</tr>' +
    //			            '</tpl>' +
    //			        '</table>' +
    //		        '</div>'
    //    	    ]
    //    	}
  ],
});
