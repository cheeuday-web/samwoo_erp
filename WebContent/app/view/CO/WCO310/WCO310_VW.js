Ext.define('iPlusERP.view.CO.WCO310.WCO310_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO310_VW',
  controller: 'WCO310',
  viewModel: 'WCO310',
  layout: 'fit',
  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],
  tbar: [
    {
      xtype: 'container',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      width: '100%',
      items: [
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
                            value: '0',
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
                      flex: 1,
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
        {
          xtype: 'fieldset',
          flex: 1,
          title: replaceLocale('일괄적용'),
          collapsible: true,
          padding: '0 0 10 0',
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          defaults: {
            margin: '0 10 0 0',
            labelWidth: 60,
            labelAlign: 'right',
          },
          items: [
            {
              xtype: 'combo',
              fieldLabel: '단위',
              itemId: 'cboUnit',
              queryMode: 'local',
              displayField: 'CODE_NAME',
              valueField: 'CODE_ID',
              bind: {
                store: '{storeCombo_Unit}',
              },
            },
            {
              xtype: 'button',
              itemId: 'btnApplyUnit',
              ui: 'btnCls_other2',
              text: '적용',
            },
            {
              xtype: 'combo',
              fieldLabel: '사업장',
              itemId: 'cboPlantCode',
              queryMode: 'local',
              displayField: 'CODE_NAME',
              valueField: 'CODE_ID',
              bind: {
                store: '{cboStore_Plant}',
              },
            },
            {
              xtype: 'button',
              itemId: 'btnApplyPlantCode',
              ui: 'btnCls_other2',
              text: '적용',
            },
            {
              xtype: 'combo',
              fieldLabel: 'TYPE',
              itemId: 'cboTypeSeq',
              queryMode: 'local',
              displayField: 'CODE_NAME',
              valueField: 'CODE_ID',
              bind: {
                store: '{cboStore_TypeSeq}',
              },
            },
            {
              xtype: 'button',
              itemId: 'btnApplyTypeSeq',
              ui: 'btnCls_other2',
              text: '적용',
            },
            {
              xtype: 'combo',
              fieldLabel: 'LOT관리',
              itemId: 'cboLotFlag',
              queryMode: 'local',
              displayField: 'CODE_NAME',
              valueField: 'CODE_ID',
              bind: {
                store: '{storeCombo_LotFlag}',
              },
            },
            {
              xtype: 'button',
              itemId: 'btnApplyLotFlag',
              ui: 'btnCls_other2',
              text: '적용',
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
      bind: '{store_01}',
      columnLines: true,
      columnSortable: true,
      stateful: true,
      stateId:
        'WCO310_grid_01_V2' + window.sessionStorage.getItem('loginFlagUser'),
      plugins: [
        {
          ptype: 'cellediting',
          clicksToEdit: 1,
        },
        {
          ptype: 'gridexporter',
        },
        {
          ptype: 'clipboard',
        },
      ],

      selModel: {
        type: 'spreadsheet',
        columnSelect: true,
        extensible: false,
        enablePaste: true,
      },

      columns: [
        {
          xtype: 'checkcolumn',
          headerCheckbox: true,
          dataIndex: 'SELECT_FLAG',
          text: '일괄적용',
          sortable: false,
          menuDisabled: true,
          listeners: {
            beforecheckchange: 'onbeforecheckchange',
            headercheckchange: 'onHeaderCheckChange',
          },
        },
        {
          dataIndex: 'ITEM_KIND_NAME1',
          width: 60,
          text: replaceLocale('대분류'),
        },
        {
          align: 'center',
          width: 50,
          dataIndex: 'MATERIAL_FLAG_NAME',
          text: replaceLocale('품목') + '<br>' + replaceLocale('계정'),
        },
        // {
        //   dataIndex: 'ITEM_KIND_NAME2',
        //   width: 60,
        //   text: '중분류',
        // },
        // {
        //   dataIndex: 'ITEM_KIND_NAME3',
        //   width: 60,
        //   text: '소분류',
        // },
        {
          dataIndex: 'ITEM_CODE',
          text: replaceLocale('품목코드'),
        },
        {
          dataIndex: 'MATERIAL_NAME',
          text: replaceLocale('품목명'),
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('규격'),
          cls: 'editColumnCls',
          editor: {
            xtype: 'textfield',
          },
          renderer: function (value, meta, record) {
            // meta.tdStyle = 'background-color:#f2f2f2;';
            return value;
          },
        },
        {
          dataIndex: 'MANUFACTORY',
          text: replaceLocale('제조사'),
          cls: 'editColumnCls',
          editor: {
            xtype: 'textfield',
          },
          renderer: function (value, meta, record) {
            // meta.tdStyle = 'background-color:#f2f2f2;';
            return value;
          },
        },
        // {
        //   dataIndex: 'PART_NO',
        //   text: replaceLocale('Part No'),
        //   cls: "editColumnCls",
        //   renderer: function (value, meta, record) {
        //     meta.tdStyle = 'background-color:#f2f2f2;';
        //     return value;
        //   }
        // },
        {
          xtype: 'checkcolumn',
          dataIndex: 'ROHS_FLAG',
          text: replaceLocale('ROHS'),
          cls: 'editColumnCls',
          trueValue: '1',
          falseValue: '0',
        },
        {
          dataIndex: 'UNIT',
          text: replaceLocale('단위'),
          cls: 'editColumnCls',
          align: 'center',
          editor: {
            xtype: 'combo',
            displayField: 'CODE_NAME',
            valueField: 'CODE_ID',
            queryMode: 'local',
            allowBlank: false,
            editable: false,
            bind: {
              store: '{storeCombo_Unit}',
            },
          },
          renderer: 'onSetUnit',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SAFE_INVOICE',
          format: '0,000',
          text: replaceLocale('안전재고'),
          cls: 'editColumnCls',
          editor: {
            xtype: 'numberfield',
            hideTrigger: true,
            mouseWheelEnabled: false,
            keyNavEnabled: false,
            allowDecimals: false,
            allowExponential: false, // 지수 표현(e) 입력 방지
            maskRe: /[0-9]/, // 키보드 입력 시 숫자만 허용
            stripCharsRe: /[^0-9]/, // 숫자가 아닌 문자가 들어오면 즉시 제거
          },
          renderer: function (value, meta, record) {
            // meta.tdStyle = 'background-color:#FAF4C0;font-weight:bold;';
            // meta.tdStyle = 'background-color:#f2f2f2;';
            return Ext.util.Format.number(value, '0,000');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'STANDARD_PRICE',
          format: '0,000',
          text: replaceLocale('표준단가'),
          cls: 'editColumnCls',
          editor: {
            xtype: 'numberfield',
            hideTrigger: true,
            mouseWheelEnabled: false,
            keyNavEnabled: false,
            allowDecimals: false,
            allowExponential: false, // 지수 표현(e) 입력 방지
            maskRe: /[0-9]/, // 키보드 입력 시 숫자만 허용
            stripCharsRe: /[^0-9]/, // 숫자가 아닌 문자가 들어오면 즉시 제거
          },
          renderer: function (value, meta, record) {
            // meta.tdStyle = 'background-color:#f2f2f2;';
            return Ext.util.Format.number(value, '0,000');
          },
        },
        {
          dataIndex: 'PLANT_CODE',
          text: replaceLocale('사업장'),
          cls: 'editColumnCls',
          align: 'center',
          editor: {
            xtype: 'combo',
            displayField: 'CODE_NAME',
            valueField: 'CODE_ID',
            queryMode: 'local',
            allowBlank: false,
            editable: false,
            bind: {
              store: '{cboStore_Plant}',
            },
          },
          renderer: 'onSetPlantCode',
        },
        {
          dataIndex: 'TYPE_SEQ',
          text: replaceLocale('TYPE'),
          cls: 'editColumnCls',
          editor: {
            xtype: 'combo',
            displayField: 'CODE_NAME',
            valueField: 'CODE_ID',
            queryMode: 'local',
            allowBlank: false,
            editable: false,
            bind: {
              store: '{cboStore_TypeSeq}',
            },
          },
          renderer: 'onSetTypeSeq',
        },
        {
          dataIndex: 'LOT_FLAG',
          text: replaceLocale('LOT') + '<br>' + replaceLocale('관리'),
          cls: 'editColumnCls',
          align: 'center',
          editor: {
            xtype: 'combo',
            displayField: 'CODE_NAME',
            valueField: 'CODE_ID',
            queryMode: 'local',
            allowBlank: false,
            editable: false,
            bind: {
              store: '{storeCombo_LotFlag}',
            },
          },
          renderer: 'onSetLotFlag',
        },
        // {
        //   dataIndex: 'DRAWING_NO',
        //   text: replaceLocale('도면번호'),
        //   cls: "editColumnCls",
        //   editor: {
        //     xtype: 'textfield',
        //   },
        //   renderer: function (value, meta, record) {
        //     meta.tdStyle = 'background-color:#f2f2f2;';
        //     return value;
        //   }
        // },
        //------------------------------------------------------------------------------------
        // {
        //   xtype: 'numbercolumn',
        //   dataIndex: 'LEAD_TIME',
        //   format: '0,000',
        //   text: '구매소요일',
        // },
        // {
        //   xtype: 'checkcolumn',
        //   text: '표준<br>BOM',
        //   align: 'center',
        //   dataIndex: 'BOM_FLAG',
        //   disabled: true,
        //   width: 70,
        // },
        // {
        //   text: '내/외자',
        //   align: 'center',
        //   width: 100,
        //   dataIndex: 'FLOWINOUT',
        //   renderer: 'onRenderer_FLOWINOUT',
        // },
        // {
        //   text: '안전재고 미달<br>팝업알림',
        //   align: 'center',
        //   width: 120,
        //   dataIndex: 'SAFE_INVOICE_CALL_FLAG',
        //   renderer: function (value, meta, record) {
        //     if (value == '0') {
        //       return 'X';
        //     } else {
        //       return 'O';
        //     }
        //   },
        //   exportRenderer: function (
        //     value,
        //     meta,
        //     record,
        //     rowIndex,
        //     colIndex,
        //     store
        //   ) {
        //     if (value == '0') {
        //       return 'X';
        //     } else {
        //       return 'O';
        //     }
        //   },
        // },
        // {
        //   text: '검사<br>여부',
        //   align: 'center',
        //   width: 50,
        //   dataIndex: 'INSPECTFLAG',
        //   renderer: function (value, meta, record) {
        //     if (value == '0') {
        //       return 'X';
        //     } else {
        //       return 'O';
        //     }
        //   },
        //   exportRenderer: function (
        //     value,
        //     meta,
        //     record,
        //     rowIndex,
        //     colIndex,
        //     store
        //   ) {
        //     if (value == '0') {
        //       return 'X';
        //     } else {
        //       return 'O';
        //     }
        //   },
        // },
        // {
        //   text: '단종<br>여부',
        //   align: 'center',
        //   width: 50,
        //   renderer: function (value, meta, record) {
        //     if (value == '0') {
        //       return 'X';
        //     } else {
        //       return 'O';
        //     }
        //   },
        // },
        // {
        //   xtype: 'datecolumn',
        //   minWidth: 100,
        //   dataIndex: 'NOT_PUR_PLAN_DATE',
        //   text: '단종예정일',
        // },
        // {
        //   xtype: 'datecolumn',
        //   minWidth: 100,
        //   dataIndex: 'NOT_PUR_DATE',
        //   text: '단종일',
        // },
        // {
        //   text: 'LOT관리<br>여부',
        //   width: 100,
        //   dataIndex: 'LOT_FLAG',
        //   renderer: function (value, meta, record) {
        //     if (value == '0') {
        //       return 'X';
        //     } else {
        //       return 'O';
        //     }
        //   },
        // },
        // {
        //   text: '재고<br>관리',
        //   align: 'center',
        //   width: 100,
        //   dataIndex: 'STOCK_USE_FLAG',
        //   renderer: function (value, meta, record) {
        //     if (value == '0') {
        //       return 'X';
        //     } else {
        //       return 'O';
        //     }
        //   },
        //   exportRenderer: function (
        //     value,
        //     meta,
        //     record,
        //     rowIndex,
        //     colIndex,
        //     store
        //   ) {
        //     if (value == '0') {
        //       return 'X';
        //     } else {
        //       return 'O';
        //     }
        //   },
        // },
        // {
        //   text: '수불<br>관리',
        //   align: 'center',

        //   width: 100,
        //   dataIndex: 'SUBUL_USE_FLAG',
        //   renderer: function (value, meta, record) {
        //     if (value == '0') {
        //       return 'X';
        //     } else {
        //       return 'O';
        //     }
        //   },
        //   exportRenderer: function (
        //     value,
        //     meta,
        //     record,
        //     rowIndex,
        //     colIndex,
        //     store
        //   ) {
        //     if (value == '0') {
        //       return 'X';
        //     } else {
        //       return 'O';
        //     }
        //   },
        // },
        // {
        //   dataIndex: 'ETC',
        //   text: '비고',
        // },
        // {
        //   text: '사업장',
        //   width: 60,
        //   dataIndex: 'PLANT_NAME',
        // },
        // {
        //   align: 'center',
        //   dataIndex: 'OPMAN_NAME',
        //   text: '최종등록자',
        // },
        // {
        //   xtype: 'datecolumn',
        //   align: 'center',
        //   width: 120,
        //   dataIndex: 'OPTIME',
        //   format: 'Y-m-d H:i:s',
        //   text: '최종변경일시',
        //   exportRenderer: true,
        // },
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
