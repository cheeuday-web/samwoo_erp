/***************************************************************************
 * 프로그램명 : 구매관리 > 자재출고관리 > 자재출고처리
 * 파  일  명 : WMA528_VW
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1. 2024.12.03
 *       - 수정자   : 김유진
 *       - 수정내역 : 검색어 조건 추가
 * 설      명 : 제품출고처리 viEW
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA500.WMA528_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WMA528_VW',

  controller: 'WMA528_CT',
  viewModel: {
    type: 'WMA528_ST',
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

  items: [
    {
      xtype: 'tabpanel',
      flex: 1,
      region: 'center',
      itemId: 'tabpanel',
      scrollable: true,
      activeTab: 0,
      items: [
        {
          title: '자재출고처리대상',
          itemId: 'grid_tab01',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'fieldset',
              width: '100%',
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
                  flex: 1,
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
                          itemId: 'btn_SearchDate01',
                          dfLink: 'df_Search01',
                          text: replaceLocale('출고(요청)일'),
                          iconAlign: 'right',
                          // iconCls: 'x-fa fa-caret-down',
                          ui: 'btnCls_other3',
                          menu: {
                            plain: true,
                            items: [
                              {
                                text: '기본',
                                gubun: '00',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1일',
                                gubun: '01',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1주',
                                gubun: '02',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1개월',
                                gubun: '03',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1년',
                                gubun: '04',
                                handler: 'onBtn_Menu_Click',
                              },
                              { xtype: 'menuseparator' },
                              { text: '직접입력' },
                              {
                                xtype: 'datefield',
                                itemId: 'df_Search01_FromDate',
                                emptyText: 'From',
                                width: 130,
                                value: Ext.Date.add(
                                  new Date(),
                                  Ext.Date.DAY,
                                  -7
                                ),
                              },
                              {
                                xtype: 'datefield',
                                itemId: 'df_Search01_ToDate',
                                emptyText: 'To',
                                width: 130,
                                value: new Date(),
                              },
                              {
                                xtype: 'button',
                                itemId: 'btn_Apply',
                                margin: 5,
                                gubun: '05',
                                ui: 'btnCls_other2',
                                text: '적용하기',
                              },
                            ],
                          },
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
                                xtype: 'textfield',
                                itemId: 'searchReqDept',
                                emptyText: '요청부서',
                                autoEl: {
                                  'data-qtip': '요청부서',
                                },
                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchReqEmpNM',
                                emptyText: '요청자',
                                autoEl: {
                                  'data-qtip': '요청자',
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
                          xtype: 'combobox',
                          itemId: 'cboFactory',
                          fieldLabel: replaceLocale('회사명'),
                          labelAlign: 'right',
                          labelSeparator: ' ',
                          labelWidth: 90,
                          queryMode: 'local',
                          displayField: 'CODE_NAME',
                          valueField: 'CODE_ID',
                          bind: {
                            store: '{cboStore_Factory}',
                          },
                          editable: false,
                          hidden: true,
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          defaults: {
                            flex: 1,
                            margin: '0 5 0 0',
                          },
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
                              xtype: 'datefield',
                              fieldLabel: replaceLocale('출고일'),
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              itemId: 'dtOutputFrdate',
                              value: new Date(),
                            },
                          ],
                          margin: '0 0 0 52',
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
                              xtype: 'combo',
                              itemId: 'combo_OutFlag',
                              name: 'OUPUT_FLAG',
                              fieldLabel: replaceLocale('출고상태'),
                              editable: false,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStore_OutFlag}',
                              },
                              enableKeyEvents: true,
                              editable: false,
                              value: '0',
                              triggers: {
                                clear: {
                                  cls: 'x-form-clear-trigger',
                                  hideOnReadOnly: false,
                                  handler: 'onClearTriggerClick',
                                },
                              },
                            },
                          ],
                        },
                        {
                          xtype: 'tbspacer',
                          flex: 1,
                        },
                        {
                          xtype: 'textfield',
                          itemId: 'tf_Search',
                          fieldLabel: replaceLocale('통합검색'),
                          emptyText: replaceLocale(
                            '품목코드, 품목명, 규격, 제조사, Part_No, 연관번호'
                          ),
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
            {
              xtype: 'fieldset',
              width: '100%',
              title: replaceLocale('일괄적용'),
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
                          fieldLabel: replaceLocale('출고창고'),
                          name: 'WAREHOUSE_CODE',
                          itemId: 'tfOutputWareHouseCode',
                          hidden: true,
                        },
                        {
                          xtype: 'textfield',
                          fieldLabel: replaceLocale('출고창고'),
                          name: 'WAREHOUSE_NAME',
                          itemId: 'tfOutputWareHouseName',
                          enableKeyEvents: true,
                          editable: false,
                          inputType: 'search',
                          triggers: {
                            search: {
                              cls: 'x-form-search-trigger',
                              hideOnReadOnly: false,
                              handler: 'onOpenWindow',
                            },
                          },
                        },
                        {
                          xtype: 'textfield',
                          fieldLabel: replaceLocale('출고부서'),
                          name: 'Department_Name',
                          itemId: 'outputDeptCode',
                          hidden: true,
                        },
                        {
                          xtype: 'textfield',
                          fieldLabel: replaceLocale('출고부서'),
                          name: 'Department_Name',
                          itemId: 'outputDeptName',
                          enableKeyEvents: true,
                          editable: false,
                          inputType: 'search',
                          triggers: {
                            search: {
                              cls: 'x-form-search-trigger',
                              hideOnReadOnly: false,
                              handler: 'onOpenWindow',
                            },
                          },
                          hidden: true,
                        },
                        {
                          xtype: 'textfield',
                          fieldLabel: replaceLocale('출고담당자'),
                          name: 'OUTPUT_EMPCODE',
                          itemId: 'tfOutpuEmpCode',
                          hidden: true,
                        },
                        {
                          xtype: 'textfield',
                          fieldLabel: replaceLocale('출고담당자'),
                          name: 'OUTPUT_EMPNAME',
                          itemId: 'tfOutpuEmpName',
                          enableKeyEvents: true,
                          editable: false,
                          inputType: 'search',
                          triggers: {
                            search: {
                              cls: 'x-form-search-trigger',
                              hideOnReadOnly: false,
                              handler: 'onOpenWindow',
                            },
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'gridpanel',
              itemId: 'grid_01',
              flex: 1,
              bind: {
                store: '{store_01}',
              },
              selModel: 'cellmodel',
              columnLines: true,
              viewConfig: {
                enableTextSelection: true,
                emptyText:
                  '<center>' +
                  replaceLocale('데이터가 없습니다.') +
                  '</center>',
                overItemCls: 'row-over-color-none',
              },
              plugins: [
                {
                  ptype: 'cellediting',
                  clicksToEdit: 1,
                },
                {
                  ptype: 'gridexporter',
                },
                {
                  ptype: 'gridfilters',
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
                  locked: true,
                  renderer: function (value, meta, record, row, col) {
                    if (record.get('OUT_FLAG') == '1') {
                      meta.tdCls = 'x-item-disabled';
                    }
                    return new Ext.ux.CheckColumn().renderer(value);
                  },
                },
                {
                  xtype: 'gridcolumn',
                  text: '상태',
                  width: 50,
                  locked: true,
                  renderer: function (value, meta, record) {
                    if (record.get('OUT_FLAG') == '0') {
                      meta.tdStyle =
                        'border:1px solid red; color:white; background-color:red;';
                      value = '요청';
                    } else if (record.get('OUT_FLAG') == '1') {
                      meta.tdStyle =
                        'border:1px solid #3867E8; color:white; background-color:#3867E8;';
                      value = '출고';
                    }
                    return value;
                  },
                  exportRenderer: function (value, meta, record) {
                    if (record.get('OUT_FLAG') == '0') {
                      value = '요청';
                    } else if (record.get('OUT_FLAG') == '1') {
                      value = '출고';
                    }
                    return value;
                  },
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'OUTPUT_NO',
                  text: '출고처리번호',
                  width: 100,
                  locked: true,
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'OUTPUT_DATE',
                  text: '출고(요청)일',
                  locked: true,
                },
                {
                  xtype: 'gridcolumn',
                  text: '품목정보',
                  locked: true,
                  columns: [
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_CODE',
                      text: '품목코드',
                      width: 90,
                      align: 'center',
                      locked: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_NAME',
                      width: 150,
                      text: '품목명',
                      locked: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_SPEC',
                      width: 100,
                      text: '규격',
                      locked: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'PART_NO',
                      width: 100,
                      text: 'Part No',
                      locked: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MANUFACTORY',
                      width: 100,
                      text: '제조사',
                      locked: true,
                      hidden: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      width: 50,
                      dataIndex: 'UNIT_NAME',
                      text: '단위',
                      align: 'center',
                      locked: true,
                    },
                  ],
                },
                {
                  xtype: 'numbercolumn',
                  format: '0,000.0',
                  dataIndex: 'SAVE_TIME_STOCK_QTY',
                  text: '재고수량',
                  width: 100,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'ORDER_QTY',
                  format: '0,000.0',
                  width: 100,
                  text: '요청수량',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'OUTPUT_QTY',
                  width: 100,
                  format: '0,000.0',
                  text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고수량',
                  cls: 'editColumnCls',
                  filter: null,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'USE_NAME',
                  width: 100,
                  text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 사용용도',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'textfield',
                    itemId: 'col_useName',
                    editable: false,
                    triggers: {
                      search: {
                        cls: 'x-form-search-trigger',
                        handler: 'onOpenWindow',
                      },
                    },
                  },
                  filter: null,
                },
                {
                  xtype: 'gridcolumn',
                  width: 100,
                  dataIndex: 'INPUT_WAREHOUSE_NAME',
                  text: '입고창고',
                  sortable: false,
                },
                {
                  align: 'center',
                  dataIndex: 'IN_WL_CODE',
                  text: 'IN_LOCATION_CODE',
                  menuDisabled: 'false',
                  sortable: false,
                  hidden: true,
                },
                {
                  align: 'left',
                  dataIndex: 'IN_WL_NAME',
                  width: 100,
                  name: 'IN_LOCATION_NAME',
                  text: 'LOCATION<br>(입고)',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'OUTPUT_WAREHOUSE_NAME',
                  text: '출고창고',
                  width: 100,
                },
                {
                  align: 'center',
                  dataIndex: 'OUT_WL_CODE',
                  text: 'OUT_LOCATION_CODE',
                  hidden: true,
                },
                {
                  align: 'left',
                  width: 100,
                  dataIndex: 'OUT_WL_NAME',
                  name: 'OUT_LOCATION_NAME',
                  text: 'LOCATION<br>(출고)',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'LOT_INFO',
                  width: 80,
                  align: 'center',
                  text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> LOT No',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'textfield',
                    itemId: 'col_LotInfo',
                    editable: false,
                    triggers: {
                      search: {
                        cls: 'x-form-search-trigger',
                        handler: 'onOpenWindow',
                      },
                    },
                  },
                  filter: null,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'OUTPUT_DEPTNM',
                  width: 100,
                  text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고부서',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'textfield',
                    itemId: 'col_OutputDept',
                    editable: false,
                    triggers: {
                      search: {
                        cls: 'x-form-search-trigger',
                        handler: 'onOpenWindow',
                      },
                    },
                  },
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
                  width: 80,
                  dataIndex: 'OUTPUT_EMPNM',
                  text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고담당자',
                  cls: 'editColumnCls',
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
                  width: 80,
                  align: 'center',
                  dataIndex: 'OUTPUT_DEPTNM',
                  text: '요청부서',
                },
                {
                  xtype: 'gridcolumn',
                  width: 80,
                  align: 'center',
                  dataIndex: 'ORDER_CHARGE_NAME',
                  text: '요청자',
                },
                {
                  xtype: 'gridcolumn',
                  text: '연관번호',
                  columns: [
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'T_ORDER_NO_01',
                      text: '수주번호',
                      width: 120,
                      align: 'center',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'T_ORDER_NO_02',
                      width: 120,
                      text: '생산의뢰번호',
                      align: 'center',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'SERIAL_NO',
                      width: 120,
                      text: 'S/NO',
                    },
                  ],
                },

                {
                  xtype: 'gridcolumn',
                  width: 250,
                  dataIndex: 'REMARK',
                  text: '비고',
                  editor: {
                    xtype: 'textfield',
                    selectOnFocus: true,
                  },
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  width: 70,
                  dataIndex: 'LAST_SAVE_CHARGE',
                  text: '최종<br>수정자',
                },
                {
                  xtype: 'datecolumn',
                  align: 'center',
                  format: 'Y/m/d H:i:s',
                  dataIndex: 'LAST_SAVE_TIME',
                  text: '최종<br>수정일',
                },
                {
                  xtype: 'checkcolumn',
                  width: 40,
                  dataIndex: 'DELETE_FLAG',
                  align: 'center',
                  headerCheckbox: true,
                  text: '선택',
                  renderer: function (value, meta, record, row, col) {
                    if (record.get('OUT_FLAG') == '0') {
                      meta.tdCls = 'x-item-disabled';
                    }
                    meta.tdStyle = 'background-color:red;';
                    return new Ext.ux.CheckColumn().renderer(value);
                  },
                },
              ],
            },
          ],
        },
        {
          xtype: 'panel',
          title: '출고참조',
          itemId: 'grid_tab02',
          hidden: true,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_02',
              flex: 1,
              padding: '0 0 0 0',
              viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
                enableTextSelection: true,
              },
              bind: {
                store: '{store_02}',
              },
              dockedItems: [
                {
                  xtype: 'toolbar',
                  dock: 'top',
                  padding: '0 0 5px 0',
                  items: [
                    {
                      xtype: 'fieldset',
                      flex: 1,
                      dock: 'top',
                      collapsible: false,
                      layout: {
                        type: 'hbox',
                        align: 'strech',
                      },
                      padding: '5 0 1 0',
                      margin: '5 0 0 0',
                      items: [
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          margin: 0,
                          fieldLabel: 'Label',
                          hideLabel: true,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                            padding: '0 0 1px 0',
                          },
                          items: [
                            {
                              xtype: 'combobox',
                              itemId: 'cbo_ProdDept',
                              name: 'PROD_DEPT',
                              fieldLabel: '생산부서',
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              labelWidth: 60,
                              margin: '0 25 0 0',
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStore_ProdDept}',
                              },
                              editable: false,
                              enableKeyEvents: true,
                              allowBlank: false,
                            },
                            {
                              xtype: 'label',
                              text: '생산일자',
                              margin: '8 2 0 0',
                            },
                            {
                              xtype: 'button',
                              text: '&lt;',
                              itemId: 'WMA528_VW_Previous',
                              margin: '0 0 0 0',
                              ui: 'default-small',
                            },
                            {
                              xtype: 'datefield',
                              itemId: 'dfProdDate',
                              margin: '0 0 0 0',
                              fieldLabel: '',
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              labelAlign: 'right',
                              format: 'Y-m-d',
                              labelWidth: 0,
                              width: 120,
                              enableKeyEvents: true,
                              editable: false,
                              value: new Date(),
                            },
                            {
                              xtype: 'button',
                              text: '&gt;',
                              itemId: 'WMA528_VW_Next',
                              margin: '0 0 0 0',
                              ui: 'default-small',
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          flex: 0.04,
                          margin: 0,
                          fieldLabel: 'Label',
                          hideLabel: true,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                            padding: '0 0 1px 0',
                          },
                          items: [
                            {
                              xtype: 'button',
                              itemId: 'BtnApply',
                              text: '적용',
                              ui: 'btnCls_other2',
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
              plugins: [
                {
                  ptype: 'cellediting',
                  clicksToEdit: 1,
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                  style: 'text-align:center;',
                  align: 'center',
                  dataIndex: 'string',
                  text: '',
                },
                {
                  xtype: 'checkcolumn',
                  style: 'text-align:center;',
                  width: 60,
                  dataIndex: 'SELECT_FLAG',
                  align: 'center',
                  text: '선택',
                  hidden: false,
                },
                {
                  xtype: 'gridcolumn',
                  style: 'text-align:center;',
                  width: 100,
                  dataIndex: 'MATERIAL_CODE',
                  align: 'center',
                  text: '생산품목코드',
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
                  style: 'text-align:center;',
                  width: 200,
                  dataIndex: 'ITEM_NAME',
                  text: '생산품목명',
                  renderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                  ) {
                    var first =
                        !rowIndex ||
                        value !== store.getAt(rowIndex - 1).get('ITEM_NAME'),
                      last =
                        rowIndex >= store.getCount() - 1 ||
                        value !== store.getAt(rowIndex + 1).get('ITEM_NAME');
                    meta.css +=
                      'row-span' +
                      (first ? ' row-span-first' : '') +
                      (last ? ' row-span-last' : '');
                    if (first) {
                      var i = rowIndex + 1;
                      while (
                        i < store.getCount() &&
                        value === store.getAt(i).get('ITEM_NAME')
                      ) {
                        i++;
                      }
                      var rowHeight = 20,
                        padding = 6,
                        height = rowHeight * (i - rowIndex) - padding + 'px';
                      meta.attr =
                        'style="height:' +
                        height +
                        ';line-height:' +
                        height +
                        ';"';
                    }
                    return first ? value : '';
                  },
                },
                {
                  xtype: 'gridcolumn',
                  style: 'text-align:center;',
                  width: 400,
                  dataIndex: 'SEARCH_ITEM_NAME',
                  text: '품목조회명칭',
                },
                {
                  xtype: 'gridcolumn',
                  style: 'text-align:center;',
                  width: 50,
                  dataIndex: 'UNIT_NAME',
                  text: '단위',
                  align: 'center',
                },

                {
                  xtype: 'numbercolumn',
                  style: 'text-align:center;',
                  dataIndex: 'OUTPUT_QTY',
                  align: 'end',
                  format: '0,000.0',
                  width: 80,
                  text: '출고량',
                  editor: {
                    xtype: 'numberfield',
                    decimalPrecision: 3,
                    selectOnFocus: true,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                },
                {
                  xtype: 'gridcolumn',
                  style: 'text-align:center;',
                  width: 80,
                  dataIndex: 'OUTPUT_GBN',
                  align: 'center',
                  text: '출고<br>구분',
                  hidden: false,
                },
                {
                  xtype: 'gridcolumn',
                  style: 'text-align:center;',
                  width: 100,
                  defaultWidth: 70,
                  dataIndex: 'PROD_DEPT',
                  text: '사용부서코드',
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
                  style: 'text-align:center;',
                  width: 100,
                  defaultWidth: 70,
                  dataIndex: 'PROD_DEPT_NAME',
                  text: '사용부서',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
