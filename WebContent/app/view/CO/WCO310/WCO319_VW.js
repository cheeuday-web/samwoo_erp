/***************************************************************************
 * 프로그램명 : 기준정보 > 자재관리 > 자재마스터 등록
 * 파  일  명 : WCO319_VW
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 :자재마스터 등록View
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO310.WCO319_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO319_VW',

  controller: 'WCO319_CT',
  viewModel: 'WCO319_ST',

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
      title: replaceLocale('상세검색'),
      flex: 1,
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
                  ytype: true,
                  text: '선택사항',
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
                        value: '1120802',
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
                        itemId: 'cbo_plant',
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
                  flex: 2,
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: '통합검색',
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
    },
  ],

  items: [
    {
      xtype: 'panel',
      flex: 1,
      layout: {
        type: 'border',
        align: 'stretch',
      },
      title: replaceLocale('자재마스터 등록'),
      tools: [
        {
          xtype: 'button',
          itemId: 'btn_SaveAs',
          text: '다른 이름으로 저장',
          ui: 'btnCls_other2',
        },
      ],
      items: [
        {
          xtype: 'gridpanel',
          itemId: 'grid_01',
          region: 'west',
          width: 360,
          minWidth: 360,
          bind: {
            store: '{store_01}',
          },
          split: true,
          viewConfig: {
            emptyText: '<center>데이터가 없습니다.</center>',
            stripeRows: true,
            enableTextSelection: true,
            getRowClass: function (record) {
              return record.get('DELETE_FLAG') == '0' ? '' : 'RowFontColor1';
            },
          },
          columns: [
            {
              xtype: 'rownumberer',
              text: 'No',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_FLAG_NAME',
              text: '품목<br>계정',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'ITEM_CODE',
              text: '품목코드',
              align: 'center',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_NAME',
              text: '품목명',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_SPEC',
              text: '규격',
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
            },

            {
              xtype: 'gridcolumn',
              dataIndex: 'UNIT_NAME',
              text: '단위',
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'SAFE_INVOICE',
              text: '안전재고',
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'STANDARD_PRICE',
              text: '표준단가',
            },
            {
              xtype: 'numbercolumn',
              style: 'text-align:center;',
              align: 'end',
              dataIndex: 'LEAD_TIME',
              text: '구매소요일',
            },
            {
              xtype: 'checkcolumn',
              text: '표준<br>BOM',
              dataIndex: 'BOM_FLAG',
              disabled: true,
              align: 'center',
            },
            {
              xtype: 'gridcolumn',
              text: '내/외자',
              align: 'center',
              renderer: 'onRenderer_FLOWINOUT',
            },
            {
              xtype: 'checkcolumn',
              text: '안전재고 미달<br>팝업알림',
              align: 'center',
              //sortable: false,
              dataIndex: 'SAFE_INVOICE_CALL_FLAG',
            },
            {
              xtype: 'checkcolumn',
              text: '검사<br>여부',
              align: 'center',
              dataIndex: 'INSPECTFLAG',
            },
            {
              xtype: 'checkcolumn',
              text: '단종<br>여부',
              align: 'center',
              dataIndex: 'NOT_PUR_FLAG',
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
              dataIndex: 'NOT_PUR_DATE',
              text: '단종일',
            },
            {
              xtype: 'checkcolumn',
              text: 'LOT관리<br>여부',
              align: 'center',
              //sortable: false,
              menuDisabled: true,
              disabled: true,
              dataIndex: 'LOT_FLAG',
            },
            {
              xtype: 'gridcolumn',
              style: 'text-align:center;',
              dataIndex: 'ETC',
              text: '비고',
            },
          ],
        },
        {
          flex: 1,
          region: 'center',
          scrollable: true,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          bodyPadding: '5 5 0 5',
          items: [
            {
              xtype: 'form',
              itemId: 'form_Detail',
              title: '',
              minWidth: 1255,
              trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
              items: [
                {
                  xtype: 'fieldset',
                  title:
                    '<span style="color:' +
                    gPointColor2 +
                    ';font-weight:bold;">기본정보</span>',
                  style: 'border:2px solid ' + gPointColor2,
                  margin: '0 10 0 10',
                  layout: {
                    type: 'vbox',
                    align: 'stretch',
                  },
                  collapsible: true,
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      items: [
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          items: [
                            {
                              xtype: 'combobox',
                              itemId: 'combo_06',
                              name: 'MATERIAL_FLAG',
                              margin: '0 25px 0 0',
                              fieldLabel: '품목계정',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              flex: 1,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{storeCombo_01}',
                              },
                              value: '1120802',
                              allowBlank: false,
                              editable: false,
                            },
                            {
                              xtype: 'combobox',
                              name: 'DATA_AUDIT_FLAG',
                              margin: '0 25px 0 0',
                              fieldLabel: '확정여부',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              flex: 1,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStore_DATA_AUDIT_FLAG}',
                              },
                              value: '1',
                              allowBlank: false,
                              forceSelection: true,
                            },
                            {
                              xtype: 'combobox',
                              itemId: 'cbo_UseFlag',
                              name: 'DELETE_FLAG',
                              fieldLabel: '사용구분',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              margin: '0 25px 0 0',
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              flex: 1,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{storeCombo_05}',
                              },
                              value: '0',
                              forceSelection: true,
                              enableKeyEvents: true,
                              allowBlank: false,
                            },
                            {
                              xtype: 'combobox',
                              name: 'PLANT_CODE',
                              fieldLabel: '사업장',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              flex: 1,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStore_Plant}',
                              },
                              forceSelection: true,
                              enableKeyEvents: true,
                              allowBlank: false,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          items: [
                            {
                              xtype: 'textfield',
                              itemId: 'MATERIAL_CODE',
                              name: 'MATERIAL_CODE',
                              margin: '0 25px 0 0',
                              fieldLabel: '품목코드',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              flex: 1,
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                              editable: false,
                            },
                            {
                              xtype: 'checkboxfield',
                              name: 'SERVICE_MATERIAL_FLAG',
                              margin: '0 180px 0 0',
                              fieldLabel: '서비스 품목여부',
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              inputValue: '1',
                              flex: 1,
                            },
                            {
                              xtype: 'combobox',
                              name: 'ITEM_KIND1',
                              itemId: 'combo_07',
                              margin: '0 25px 0 0',
                              fieldLabel: '대분류',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              flex: 1,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{storeCombo_07}',
                              },
                              forceSelection: true,
                              allowBlank: false,
                            },
                            {
                              xtype: 'combobox',
                              name: 'TYPE_SEQ',
                              text: 'TYPE',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              itemId: 'combo_TypeSeq',
                              fieldLabel: 'TYPE',
                              labelAlign: 'right',
                              flex: 1,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStore_TypeSeq}',
                              },
                              forceSelection: true,
                              allowBlank: false,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'MATERIAL_NAME',
                              margin: '0 25px 0 0',
                              flex: 1,
                              minWidth: 575,
                              fieldLabel: '품목명',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              allowBlank: false,
                            },
                            {
                              xtype: 'combobox',
                              name: 'ITEM_KIND2',
                              itemId: 'combo_08',
                              margin: '0 25px 0 0',
                              fieldLabel: '중분류',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              flex: 1,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{storeCombo_08}',
                              },
                              forceSelection: true,
                              allowBlank: false,
                            },
                            {
                              xtype: 'textfield',
                              name: 'BOX_SIZE',
                              margin: '0 25px 0 0',
                              fieldLabel: '박스사이즈',
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              flex: 1,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'MATERIAL_SPEC',
                              margin: '0 25px 0 0',
                              flex: 1,
                              minWidth: 575,
                              fieldLabel: '규격',
                              // beforeLabelTextTpl: [
                              //   '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              // ],
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              // allowBlank: false,
                            },
                            {
                              xtype: 'combobox',
                              name: 'ITEM_KIND3',
                              itemId: 'combo_09',
                              margin: '0 25px 0 0',
                              fieldLabel: '소분류',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{storeCombo_09}',
                              },
                              forceSelection: true,
                              allowBlank: false,
                            },
                            {
                              xtype: 'numberfield',
                              name: 'MAN_HOUR_UNIT',
                              margin: '0 25px 0 0',
                              fieldLabel: '단위공수(초)',
                              fieldStyle: 'text-align:right;',
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              decimalPrecision: 2,
                              value: 0,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'PART_NO',
                              fieldLabel: 'Part No',
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              margin: '0 25 0 0',
                              flex: 1,
                            },
                            {
                              xtype: 'textfield',
                              name: 'MANUFACTORY',
                              fieldLabel: '제조사',
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              margin: '0 25 0 0',
                              flex: 1,
                            },
                            {
                              xtype: 'combobox',
                              name: 'UNIT',
                              margin: '0 25px 0 0',
                              fieldLabel: '단위',
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              flex: 1,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{storeCombo_13}',
                              },
                              dirtyCls: 'fieldDirtyCls01',
                              value: '001',
                              allowBlank: false,
                              editable: false,
                            },
                            {
                              xtype: 'numberfield',
                              name: 'UNIT_WEIGHT',
                              margin: '0 25px 0 0',
                              fieldLabel: '단중',
                              fieldStyle: 'text-align:right;',
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              decimalPrecision: 2,
                              value: 0,
                            },
                          ],
                        },
                        {
                          xtype: 'component',
                          html: '<div style="border:1px dashed #b3e7ff;">',
                          margin: '9 0',
                          flex: 1,
                        },
                      ],
                    },

                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      items: [
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          items: [
                            {
                              xtype: 'fieldcontainer',
                              layout: 'hbox',
                              items: [
                                {
                                  xtype: 'numberfield',
                                  name: 'STANDARD_PRICE',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '표준단가(원)',
                                  fieldStyle: 'text-align:right;',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  decimalPrecision: 2,
                                  value: 0,
                                  flex: 1,
                                },
                                {
                                  xtype: 'numberfield',
                                  name: 'SAFE_INVOICE',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '안전재고',
                                  fieldStyle: 'text-align:right;',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  decimalPrecision: 0,
                                  value: 0,
                                  flex: 1,
                                },
                                {
                                  xtype: 'numberfield',
                                  name: 'LEAD_TIME',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '구매소요일(일)',
                                  fieldStyle: 'text-align:right;',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  decimalPrecision: 0,
                                  value: 0,
                                  flex: 1,
                                },
                              ],
                            },
                            {
                              xtype: 'fieldcontainer',
                              layout: 'hbox',
                              items: [
                                {
                                  xtype: 'combobox',
                                  name: 'INSPECTFLAG',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '검사여부',
                                  //		                							                beforeLabelTextTpl: [
                                  //		                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                  //		                							                ],
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  flex: 1,
                                  queryMode: 'local',
                                  displayField: 'CODE_NAME',
                                  valueField: 'CODE_ID',
                                  bind: {
                                    store: '{storeCombo_14}',
                                  },
                                  value: false,
                                  //		                        									allowBlank: false,
                                  forceSelection: true,
                                },
                                {
                                  xtype: 'combobox',
                                  name: 'STOCK_USE_FLAG',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '재고관리',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  flex: 1,
                                  queryMode: 'local',
                                  displayField: 'CODE_NAME',
                                  valueField: 'CODE_ID',
                                  bind: {
                                    store: '{storeCombo_15}',
                                  },
                                  value: false,
                                  //		                        									allowBlank: false,
                                  forceSelection: true,
                                  listeners: {
                                    select: function (cbo) {
                                      var form = cbo.up('form').getForm();

                                      if (!cbo.getValue()) {
                                        form
                                          .findField('SUBUL_USE_FLAG')
                                          .setValue(false);
                                      }
                                    },
                                  },
                                },
                                {
                                  xtype: 'combobox',
                                  name: 'SUBUL_USE_FLAG',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '수불관리',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  flex: 1,
                                  queryMode: 'local',
                                  displayField: 'CODE_NAME',
                                  valueField: 'CODE_ID',
                                  bind: {
                                    store: '{storeCombo_15}',
                                  },
                                  value: false,
                                  forceSelection: true,
                                  listeners: {
                                    select: function (cbo) {
                                      var form = cbo.up('form').getForm();

                                      if (cbo.getValue()) {
                                        form
                                          .findField('STOCK_USE_FLAG')
                                          .setValue(true);
                                      }
                                    },
                                  },
                                },
                              ],
                            },
                            {
                              xtype: 'fieldcontainer',
                              layout: 'hbox',
                              items: [
                                {
                                  xtype: 'combobox',
                                  name: 'LOT_FLAG',
                                  margin: '0 25 0 0',
                                  fieldLabel: 'LOT<br>관리여부',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  queryMode: 'local',
                                  flex: 1,
                                  displayField: 'CODE_NAME',
                                  valueField: 'CODE_ID',
                                  bind: {
                                    store: '{storeCombo_15}',
                                  },
                                  value: false,
                                  forceSelection: true,
                                },
                                {
                                  xtype: 'combobox',
                                  name: 'FLOWINOUT',
                                  margin: '0 25 0 0',
                                  fieldLabel: '내외자<br>구분',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  flex: 1,
                                  queryMode: 'local',
                                  displayField: 'CODE_NAME',
                                  valueField: 'CODE_ID',
                                  bind: {
                                    store: '{storeCombo_17}',
                                  },
                                  value: '1',
                                  forceSelection: true,
                                },
                                {
                                  xtype: 'combobox',
                                  name: 'SAFE_INVOICE_CALL_FLAG',
                                  margin: '0 25 0 0',
                                  fieldLabel: '안전재고미달<br>팝업알림',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  queryMode: 'local',
                                  flex: 1,
                                  displayField: 'CODE_NAME',
                                  valueField: 'CODE_ID',
                                  bind: {
                                    store: '{storeCombo_18}',
                                  },
                                  value: false,
                                  forceSelection: true,
                                },
                              ],
                            },
                            {
                              xtype: 'component',
                              html: '<div style="border:1px dashed #b3e7ff;">',
                              margin: '9 10 9 0',
                              flex: 1,
                            },
                            {
                              xtype: 'fieldcontainer',
                              layout: 'hbox',
                              items: [
                                {
                                  xtype: 'datefield',
                                  name: 'NOT_PUR_PLAN_DATE',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '단종예정일',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  format: 'Y-m-d',
                                  flex: 1,
                                },
                                {
                                  xtype: 'textfield',
                                  name: 'NOT_PUR_CHARGE_NAME',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '관리자',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  readOnlyCls: 'fieldReadOnlyCls',
                                  readOnly: true,
                                  editable: false,
                                  flex: 1,
                                },
                                {
                                  xtype: 'textfield',
                                  name: 'BASE_NAME1',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '등록자',
                                  labelAlign: 'right',
                                  flex: 1,
                                  labelSeparator: ' ',
                                  readOnlyCls: 'fieldReadOnlyCls',
                                  readOnly: true,
                                  editable: false,
                                },
                                {
                                  xtype: 'textfield',
                                  name: 'NOT_PUR_CHARGE_CODE',
                                  hidden: true,
                                },
                              ],
                            },
                            {
                              xtype: 'fieldcontainer',
                              layout: 'hbox',
                              items: [
                                {
                                  xtype: 'checkboxfield',
                                  name: 'NOT_PUR_FLAG',
                                  margin: '0 180px 0 0',
                                  fieldLabel: '단종여부',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  inputValue: '1',
                                  flex: 1,
                                },
                                {
                                  xtype: 'datefield',
                                  name: 'NOT_PUR_DATE',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '단종일',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  format: 'Y-m-d',
                                  flex: 1,
                                },
                                {
                                  xtype: 'datefield',
                                  name: 'OPTIME1',
                                  margin: '0 25px 0 0',
                                  fieldLabel: '등록일시',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                  format: 'Y-m-d H:i:s',
                                  flex: 1,
                                  readOnlyCls: 'fieldReadOnlyCls',
                                  readOnly: true,
                                  editable: false,
                                },
                              ],
                            },
                            {
                              xtype: 'component',
                              html: '<div style="border:1px dashed #b3e7ff;">',
                              margin: '9 10 9 0',
                              flex: 1,
                            },
                            {
                              xtype: 'fieldcontainer',
                              layout: 'hbox',
                              items: [
                                {
                                  xtype: 'textareafield',
                                  name: 'ETC',
                                  margin: '0 25px 0 0',
                                  flex: 1,
                                  minWidth: 575,
                                  fieldLabel: '비 고',
                                  labelAlign: 'right',
                                  labelSeparator: ' ',
                                },
                                {
                                  xtype: 'fieldcontainer',
                                  layout: 'vbox',
                                  items: [
                                    {
                                      xtype: 'textfield',
                                      name: 'BASE_NAME2',
                                      margin: '0 25px 5 0',
                                      fieldLabel: '변경자',
                                      labelAlign: 'right',
                                      labelSeparator: ' ',
                                      flex: 1,
                                      readOnlyCls: 'fieldReadOnlyCls',
                                      readOnly: true,
                                      editable: false,
                                    },
                                    {
                                      xtype: 'datefield',
                                      name: 'OPTIME2',
                                      margin: '0 25px 0 0',
                                      fieldLabel: '변경일시',
                                      labelAlign: 'right',
                                      labelSeparator: ' ',
                                      format: 'Y-m-d H:i:s',
                                      readOnlyCls: 'fieldReadOnlyCls',
                                      readOnly: true,
                                      editable: false,
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          xtype: 'panel',
                          title: '자재 이미지',
                          reference: 'imagePanel',
                          layout: 'card',
                          ui: 'panelCls_10',
                          flex: 1,
                          height: 300,
                          maxWidth: 300,
                          maxHeight: 300,
                          tools: [
                            {
                              xtype: 'displayfield',
                              margin: '0 5 -8 0',
                              value:
                                '<span style="color:#fff">최적 사이즈 300px X 300px</span>',
                            },
                          ],
                          bbar: [
                            {
                              itemId: 'onCreateImage',
                              text: '등록',
                              ui: 'default-small',
                              handler: 'onCreateImage',
                            },
                            '->',
                            {
                              itemId: 'card-prev',
                              text: '&laquo; 이전',
                              ui: 'default-small',
                              handler: 'showPrevious',
                              disabled: true,
                            },
                            {
                              itemId: 'card-next',
                              text: '다음 &raquo;',
                              ui: 'default-small',
                              handler: 'showNext',
                              disabled: true,
                            },
                          ],
                          items: [
                            {
                              xtype: 'image',
                              itemId: 'card01-0',
                              src: 'resources/images/default_item_image2.png',
                              style:
                                'border:1px solid #d0d0d0; background:#fff;',
                              flex: 1,
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'grid',
                  title:
                    '<span style="font-weight:bold;color:#3892D4;">|</span> InterLock 상태',
                  bind: {
                    store: '{gridStore_InterLockStatus}',
                  },
                  ui: 'light',
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                    getRowClass: function (record) {
                      if (record.get('INTER_LOCK_FLAG') == '1') {
                        return 'boldText3';
                      }
                    },
                  },
                  hidden: true,
                  columns: [
                    {
                      xtype: 'gridcolumn',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 100,
                      dataIndex: 'INTER_LOCK_GBN_CODE',
                      text: '업무',
                      renderer: 'onRenderer_INTER_LOCK_GBN_CODE',
                    },
                    {
                      xtype: 'gridcolumn',
                      style: 'text-align:center;',
                      align: 'center',
                      defaultWidth: 60,
                      dataIndex: 'INTER_LOCK_FLAG_NAME',
                      text: '상태',
                    },
                    {
                      xtype: 'datecolumn',
                      style: 'text-align:center;',
                      width: 130,
                      align: 'center',
                      dataIndex: 'INTER_LOCK_APPLY_TIME',
                      text: '적용일시',
                      renderer: function (value) {
                        return (
                          value.substring(0, 4) +
                          '-' +
                          value.substring(4, 6) +
                          '-' +
                          value.substring(6, 8) +
                          ' ' +
                          value.substring(8, 10) +
                          ':' +
                          value.substring(10, 12)
                        );
                      },
                    },
                    {
                      xtype: 'gridcolumn',
                      style: 'text-align:center;',
                      width: 350,
                      defaultWidth: 60,
                      dataIndex: 'INTER_LOCK_CNT',
                      text: '사유',
                    },
                    {
                      xtype: 'gridcolumn',
                      style: 'text-align:center;',
                      defaultWidth: 60,
                      dataIndex: 'REG_MAN_NAME',
                      text: '등록자',
                    },
                    {
                      xtype: 'datecolumn',
                      style: 'text-align:center;',
                      width: 130,
                      align: 'center',
                      dataIndex: 'REG_TIME',
                      text: '등록일시',
                      renderer: function (value) {
                        return (
                          value.substring(0, 4) +
                          '-' +
                          value.substring(4, 6) +
                          '-' +
                          value.substring(6, 8) +
                          ' ' +
                          value.substring(8, 10) +
                          ':' +
                          value.substring(10, 12)
                        );
                      },
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'tabpanel',
              flex: 1,
              minWidth: 1250,
              minHeight: 300,
              activeTab: 0,
              items: [
                {
                  xtype: 'form',
                  itemId: 'form_InterLock',
                  title: 'InterLock',
                  layout: {
                    type: 'vbox',
                    align: 'stretch',
                  },
                  disabled: false,
                  items: [
                    {
                      xtype: 'gridpanel',
                      flex: 1,
                      bind: {
                        store: '{gridStore_InterLock}',
                      },
                      viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: true,
                        enableTextSelection: true,
                      },
                      tbar: [
                        {
                          xtype: 'fieldset',
                          width: '100%',
                          title: replaceLocale('Interlock 설정'),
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
                                  fieldLabel: replaceLocale('등록업무'),
                                  layout: 'hbox',
                                  defaults: {
                                    hideLabel: true,
                                    margin: '0 5 0 0',
                                  },
                                  items: [
                                    {
                                      xtype: 'combo',
                                      name: 'INTER_LOCK_GBN_CODE',
                                      itemId: 'cboINTER_LOCK_GBN_CODE',
                                      queryMode: 'local',
                                      displayField: 'CODE_NAME',
                                      valueField: 'CODE_ID',
                                      bind: {
                                        store: '{cboStore_INTER_LOCK_GBN_CODE}',
                                      },
                                      allowBlank: false,
                                    },
                                    {
                                      xtype: 'segmentedbutton',
                                      name: 'INTER_LOCK_FLAG',
                                      items: [
                                        {
                                          text: '중요설정',
                                          itemId: 'segBtn01',
                                          ui: 'default-small',
                                          pressed: true,
                                        },
                                        {
                                          text: '확인설정',
                                          itemId: 'segBtn03',
                                          ui: 'default-small',
                                          disabled: true,
                                        },
                                        {
                                          text: '해제',
                                          itemId: 'segBtn02',
                                          ui: 'default-small',
                                          disabled: true,
                                        },
                                      ],
                                    },
                                  ],
                                },
                                {
                                  xtype: 'fieldcontainer',
                                  fieldLabel: replaceLocale('등록사유'),
                                  layout: 'hbox',
                                  flex: 1,
                                  defaults: {
                                    hideLabel: true,
                                    margin: '0 5 0 0',
                                  },
                                  items: [
                                    {
                                      xtype: 'textfield',
                                      name: 'INTER_LOCK_CNT',
                                      itemId: 'tf_INTER_LOCK_CNT',
                                      allowBlank: false,
                                      flex: 1,
                                    },
                                    {
                                      xtype: 'button',
                                      itemId: 'BtnInterLock',
                                      ui: 'default-small',
                                      text: 'Interlock 실행',
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              xtype: 'fieldcontainer',
                              items: [
                                {
                                  xtype: 'fieldcontainer',
                                  fieldLabel: replaceLocale('적용일시'),
                                  layout: 'hbox',
                                  defaults: {
                                    flex: 1,
                                    hideLabel: true,
                                    margin: '0 5 0 0',
                                  },
                                  items: [
                                    {
                                      xtype: 'datefield',
                                      name: 'INTER_LOCK_APPLY_DATE',
                                      itemId: 'df_INTER_LOCK_APPLY_DATE',
                                      allowBlank: false,
                                      value: new Date(),
                                    },
                                    {
                                      xtype: 'combo',
                                      name: 'INTER_LOCK_APPLY_TIME',
                                      itemId: 'df_INTER_LOCK_APPLY_TIME',
                                      minValue: '0800',
                                      maxValue: '0730',
                                      increment: 30,
                                      value: Ext.util.Format.date(
                                        new Date(),
                                        'H30'
                                      ),
                                      queryMode: 'local',
                                      displayField: 'CODE_NAME',
                                      valueField: 'CODE_ID',
                                      bind: {
                                        store:
                                          '{cboStore_INTER_LOCK_APPLY_TIME}',
                                      },
                                      allowBlank: false,
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                      columns: [
                        {
                          xtype: 'rownumberer',
                          text: 'No',
                        },
                        {
                          xtype: 'gridcolumn',
                          style: 'text-align:center;',
                          align: 'center',
                          width: 100,
                          dataIndex: 'INTER_LOCK_GBN_CODE',
                          text: '등록업무',
                          renderer: 'onRenderer_INTER_LOCK_GBN_CODE',
                        },
                        {
                          xtype: 'gridcolumn',
                          style: 'text-align:center;',
                          align: 'center',
                          defaultWidth: 50,
                          dataIndex: 'INTER_LOCK_FLAG_NAME',
                          text: '상태',
                          renderer: function (value, meta, record) {
                            if (record.get('INTER_LOCK_FLAG') == '1') {
                              meta.tdStyle =
                                'background-color:#FF0000;color:#fff;';
                            } else if (record.get('INTER_LOCK_FLAG') == '2') {
                              meta.tdStyle =
                                'background-color:#1DDB16;color:#fff;';
                            } else {
                              meta.tdStyle =
                                'background-color:#93AFD1;color:#fff;';
                            }

                            return value;
                          },
                        },
                        {
                          xtype: 'datecolumn',
                          style: 'text-align:center;',
                          width: 130,
                          align: 'center',
                          dataIndex: 'INTER_LOCK_APPLY_TIME',
                          text: '적용일시',
                          renderer: function (value) {
                            return (
                              value.substring(0, 4) +
                              '-' +
                              value.substring(4, 6) +
                              '-' +
                              value.substring(6, 8) +
                              ' ' +
                              value.substring(8, 10) +
                              ':' +
                              value.substring(10, 12)
                            );
                          },
                        },
                        {
                          xtype: 'gridcolumn',
                          style: 'text-align:center;',
                          flex: 1,
                          dataIndex: 'INTER_LOCK_CNT',
                          text: '등록사유',
                        },
                        {
                          xtype: 'gridcolumn',
                          style: 'text-align:center;',
                          defaultWidth: 60,
                          dataIndex: 'REG_MAN_NAME',
                          text: '등록자',
                        },
                        {
                          xtype: 'datecolumn',
                          style: 'text-align:center;',
                          width: 130,
                          align: 'center',
                          dataIndex: 'REG_TIME',
                          text: '등록일시',
                          renderer: function (value) {
                            return (
                              value.substring(0, 4) +
                              '-' +
                              value.substring(4, 6) +
                              '-' +
                              value.substring(6, 8) +
                              ' ' +
                              value.substring(8, 10) +
                              ':' +
                              value.substring(10, 12)
                            );
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'form',
                  itemId: 'form_Docu',
                  title: '첨부파일',
                  layout: 'fit',
                  disabled: true,
                  items: [
                    {
                      xtype: 'gridpanel',
                      itemId: 'grid_Docu',
                      flex: 1,
                      bind: {
                        store: '{gridStore_Docu}',
                      },
                      viewConfig: {
                        emptyText: '<center>첨부파일이 없습니다.</center>',
                        stripeRows: true,
                        enableTextSelection: false,
                      },
                      tbar: [
                        '->',
                        {
                          xtype: 'filefield',
                          name: 'uploadFile',
                          labelSeparator: '',
                          emptyText: '첨부파일을 선택해주세요.',
                          buttonText: '파일선택',
                          buttonOnly: true,
                          ui: 'default-small',
                          listeners: {
                            afterrender: 'uploadAfterrender',
                            change: 'uploadChange',
                          },
                        },
                      ],
                      columns: [
                        {
                          xtype: 'rownumberer',
                          text: 'No',
                        },
                        {
                          text: '파일명',
                          flex: 1,
                          style: 'text-align:center;',
                          align: 'left',
                          menuDisabled: true,
                          dataIndex: 'DOCU_NAME',
                          renderer: function (value, meta, record) {
                            var FILE_EXT = record.get('FILE_EXT');
                            if (FILE_EXT == 'pdf') {
                              value =
                                '<i class="far fa-file-pdf" style="font-size:14px;"></i> ' +
                                value;
                            } else if (
                              FILE_EXT == 'xlsx' ||
                              FILE_EXT == 'xls'
                            ) {
                              value =
                                '<i class="far fa-file-excel" style="font-size:14px;"></i> ' +
                                value;
                            } else if (FILE_EXT == 'zip') {
                              value =
                                '<i class="far fa-file-archive" style="font-size:14px;"></i> ' +
                                value;
                            } else if (
                              FILE_EXT == 'docx' ||
                              FILE_EXT == 'doc'
                            ) {
                              value =
                                '<i class="far fa-file-word" style="font-size:14px;"></i> ' +
                                value;
                            } else if (
                              FILE_EXT == 'pptx' ||
                              FILE_EXT == 'ppt'
                            ) {
                              value =
                                '<i class="far fa-file-powerpoint" style="font-size:14px;"></i> ' +
                                value;
                            } else if (FILE_EXT == 'txt') {
                              value =
                                '<i class="far fa-file-alt" style="font-size:14px;"></i> ' +
                                value;
                            } else if (
                              FILE_EXT == 'jpg' ||
                              FILE_EXT == 'jpeg' ||
                              FILE_EXT == 'png' ||
                              FILE_EXT == 'bmp' ||
                              FILE_EXT == 'gif'
                            ) {
                              value =
                                '<i class="far fa-file-image" style="font-size:14px;"></i> ' +
                                value;
                            } else {
                              value =
                                '<i class="far fa-file" style="font-size:14px;"></i> ' +
                                value;
                            }

                            if (Number(record.get('FILE_SIZE')) > 0) {
                              value =
                                value +
                                ' (' +
                                number_with_delimiter(
                                  number_to_human_size(
                                    Number(record.get('FILE_SIZE'))
                                  )
                                ) +
                                ')';
                            }

                            //														if (record.get('DOWNLOAD_TERM_FLAG') == '1') {
                            //															value = '<div style="color:#919191;">' + value + '</div>';
                            //														}

                            return (
                              '<div class="docuLink_css">' + value + '</div>'
                            );
                          },
                        },
                        {
                          text: '등록자',
                          width: 80,
                          style: 'text-align:center;',
                          align: 'center',
                          menuDisabled: true,
                          sortable: false,
                          dataIndex: 'BASE_NAME',
                        },
                        {
                          text: '등록일',
                          width: 100,
                          style: 'text-align:center;',
                          align: 'center',
                          menuDisabled: true,
                          sortable: false,
                          dataIndex: 'OPTIME',
                          renderer: function (value) {
                            if (value.replace(/\s/g, '') != '') {
                              value =
                                value.substring(0, 4) +
                                '-' +
                                value.substring(4, 6) +
                                '-' +
                                value.substring(6, 8);
                            }
                            return value;
                          },
                        },
                        {
                          xtype: 'actioncolumn',
                          width: 40,
                          style: 'text-align:center;',
                          align: 'center',
                          menuDisabled: true,
                          sortable: false,
                          items: [
                            {
                              iconcls: 'x-form-search-trigger',
                              tooltip: '열람이력',
                              style: 'margin:0 5px 0 0;',
                              handler: 'onOpenDocu',
                              getTip: function (v, meta, rec) {
                                if (Number(rec.get('VIEW_CNT')) > 0) {
                                  return '열람이력';
                                } else {
                                  return '';
                                }
                              },
                              getClass: function (v, meta, rec) {
                                if (Number(rec.get('VIEW_CNT')) > 0) {
                                  return 'x-fa fa-search';
                                }
                              },
                            },
                          ],
                        },
                        {
                          xtype: 'actioncolumn',
                          width: 40,
                          style: 'text-align:center;',
                          align: 'center',
                          menuDisabled: true,
                          sortable: false,
                          items: [
                            {
                              iconCls: 'x-fas fa-minus-square',
                              tooltip: '파일삭제',
                              style: 'margin:0 5px 0 0;',
                              handler: 'onDelDocu',
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'grid',
                  itemId: 'grid_Customer',
                  title: '거래처 등록',
                  bind: {
                    store: '{gridStore_Customer}',
                  },
                  disabled: true,
                  hidden: true,
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                    listeners: {
                      refresh: function (dataview) {
                        Ext.each(dataview.panel.columns, function (column) {
                          if (column.autoSizeColumn == true) {
                            column.autoSize();
                          }
                        });
                      },
                    },
                  },
                  tbar: [
                    {
                      xtype: 'button',
                      itemId: 'btn_AddCustomer',
                      text: '거래처 추가',
                      ui: 'default-small',
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                      text: 'No',
                    },
                    {
                      xtype: 'gridcolumn',
                      minWidth: 100,
                      align: 'left',
                      style: 'text-align:center;',
                      dataIndex: 'CUSTOMER_CODE',
                      text: '거래처코드',
                      autoSizeColumn: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      minWidth: 200,
                      align: 'left',
                      style: 'text-align:center;',
                      dataIndex: 'CUSTOMER_NAME',
                      text: '거래처명',
                      autoSizeColumn: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      minWidth: 100,
                      align: 'left',
                      style: 'text-align:center;',
                      dataIndex: 'BUSINESS_NO',
                      text: '사업자번호',
                      autoSizeColumn: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      minWidth: 80,
                      align: 'left',
                      style: 'text-align:center;',
                      dataIndex: 'PRESIDENT_NAME',
                      text: '대표자명',
                      autoSizeColumn: true,
                    },
                    {
                      xtype: 'actioncolumn',
                      width: 40,
                      style: 'text-align:center;',
                      align: 'center',
                      menuDisabled: true,
                      sortable: false,
                      autoSizeColumn: true,
                      items: [
                        {
                          iconCls: 'x-fas fa-minus-square',
                          tooltip: '삭제',
                          style: 'margin:0 5px 0 0;',
                          handler: 'onDel_Customer',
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
});
