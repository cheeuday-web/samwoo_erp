// 표준BOM 등록
Ext.define('iPlusERP.view.CO.WCO500.WCO503_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO503_VW',

  controller: 'WCO503_CT',
  viewModel: 'WCO503_ST',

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
      flex: 1,
      minWidth: 1200,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'form',
          title: replaceLocale('표준BOM 등록'),
          itemId: 'form_BOM',
          bodyPadding: 5,
          tools: [
            {
              xtype: 'button',
              itemId: 'btn_CopyMaterial',
              ui: 'btnCls_other2',
              margin: '0 5 0 0',
              text: replaceLocale('다른제품 표준BOM에서 복사'),
            },
            {
              xtype: 'button',
              itemId: 'btn_ExcelUpload',
              ui: 'btnCls_other2',
              margin: '0 5 0 0',
              text: replaceLocale('엑셀 업로드'),
              hidden: true,
            },
            {
              xtype: 'button',
              itemId: 'btn_ExcelUploadReg',
              ui: 'btnCls_other2',
              margin: '0 5 0 0',
              text: replaceLocale('엑셀 파일 복사해서 등록하기'),
            },
          ],
          items: [
            {
              xtype: 'fieldset',
              title: replaceLocale('품목정보'),
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'fieldcontainer',
                  flex: 1,
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'MATERIAL_CODE',
                          itemId: 'tf_Material_code',
                          fieldLabel: replaceLocale('품목코드'),
                          editable: false,
                          fieldStyle: 'background-color:#eee;',
                          triggers: {
                            search: {
                              cls: 'x-form-search-trigger',
                              handler: 'onSearchMaterial',
                            },
                          },
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'MATERIAL_NAME',
                          fieldLabel: replaceLocale('품목명'),
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'MATERIAL_SPEC',
                          fieldLabel: replaceLocale('규격'),
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  flex: 1,
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'MATERIAL_FLAG_NAME',
                          fieldLabel: replaceLocale('품목계정'),
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          name: 'UNIT_NAME',
                          fieldLabel: replaceLocale('단위'),
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 2,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          xtype: 'tabpanel',
          itemId: 'tabpanel_Main',
          flex: 1,
          activeTab: 0,
          items: [
            {
              title: replaceLocale('표준BOM(Bill of Material)등록'),
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              tbar: [
                {
                  xtype: 'segmentedbutton',
                  margin: '0 5 0 0',
                  items: [
                    {
                      itemId: 'btn_ViewGrid',
                      iconCls: 'x-fa fa-table',
                      text: replaceLocale('그리드보기'),
                      ui: 'default-small',
                      pressed: true,
                    },
                    {
                      itemId: 'btn_ViewTree',
                      iconCls: 'x-fa fa-sitemap',
                      ui: 'default-small',
                      text: replaceLocale('트리보기'),
                    },
                  ],
                },
                {
                  xtype: 'button',
                  itemId: 'btn_Move_WCO505_VW',
                  ui: 'btnCls_other2',
                  margin: '0 5 0 0',
                  text: replaceLocale('BOM역전개로 이동'),
                },
                {
                  xtype: 'button',
                  itemId: 'btn_Change_WCO505_VW',
                  ui: 'btnCls_other2',
                  margin: '0 5 0 0',
                  text: replaceLocale('BOM순서 변경'),
                  hidden: true,
                },
                {
                  xtype: 'button',
                  ui: 'btnCls_other2',
                  text: replaceLocale('자재재고'),
                  margin: '0 5 0 0',
                  hidden: true,
                },
                {
                  xtype: 'button',
                  ui: 'btnCls_other2',
                  text: replaceLocale('엑셀파일 복사해서 입력하기'),
                  margin: '0 5 0 0',
                  hidden: true,
                },
                {
                  xtype: 'tbspacer',
                  flex: 1,
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search2',
                  fieldLabel: replaceLocale('문자열검색'),
                  flex: 1,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  inputType: 'search',
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search3',
                  fieldLabel: replaceLocale('문자열검색'),
                  hidden: true,
                  flex: 1,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  inputType: 'search',
                },
              ],
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_BOM',
                  flex: 1,
                  bind: {
                    store: '{gridStore_BOM}',
                  },
                  selModel: 'cellmodel',
                  columnLines: true,
                  sortableColumns: false,
                  stateful: true,
                  stateId:
                    'WCO503_VW_grid_BOM_v2_' +
                    window.sessionStorage.getItem('loginFlagUser'),
                  viewConfig: {
                    enableTextSelection: true,
                    emptyText:
                      '<center>' +
                      replaceLocale('데이터가 없습니다.') +
                      '</center>',
                    getRowClass: function (record) {
                      if (record.get('DELETE_FLAG') == '1') {
                        return 'textChangeColor_red';
                      } else if (record.get('BOM_LEVEL') == 0) {
                        return 'backgroudChange';
                      } else {
                        if (record.get('OWNER_ITEM_FLAG') == '1') {
                          return 'RowBackColor5';
                        }
                      }
                    },
                  },
                  plugins: [
                    {
                      ptype: 'cellediting',
                      clicksToEdit: 1,
                    },
                    {
                      ptype: 'gridexporter',
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                      locked: true,
                    },
                    // {
                    //   xtype: 'checkcolumn',
                    //   text: replaceLocale('선택'),
                    //   dataIndex: 'SELECT',
                    //   hidden: true,
                    // },
                    {
                      xtype: 'gridcolumn',
                      align: 'center',
                      dataIndex: 'BOM_LEVEL',
                      text: replaceLocale('레벨'),
                      width: 50,
                      locked: true,
                      renderer: function (value, meta, record) {
                        meta.tdStyle = 'font-weight:bold;';
                        return value;
                      },
                    },
                    {
                      align: 'center',
                      dataIndex: 'BOM_FLAG',
                      text:
                        replaceLocale('구성품') +
                        '<br>' +
                        replaceLocale('구분'),
                      cls: 'editColumnCls',
                      width: 80,
                      editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        bind: {
                          store: '{cboStore_BOM_FLAG}',
                        },
                      },
                      renderer: 'onRenderer_BOM_FLAG',
                    },
                    {
                      xtype: 'gridcolumn',
                      align: 'center',
                      width: 70,
                      dataIndex: 'MATERIAL_FLAG_NAME',
                      text:
                        replaceLocale('품목') + '</br>' + replaceLocale('계정'),
                      renderer: 'onRenderer_Search',
                      sortable: true,
                    },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'SUB_ASSY_FLAG',
                      text:
                        replaceLocale('SUB') + '<br>' + replaceLocale("ASS'Y"),
                      align: 'center',
                      width: 60,
                    },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'CA_OUT_FLAG',
                      text:
                        replaceLocale('CA') + '<br>' + replaceLocale('출고'),
                      align: 'center',
                      width: 60,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'CHILD_CODE',
                      text: replaceLocale('품목코드'),
                      align: 'center',
                      width: gColdWidth_MaterialCode,
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_NAME',
                      text: replaceLocale('품목명'),
                      width: gColdWidth_MaterialName,
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_SPEC',
                      text: replaceLocale('규격'),
                      width: gColdWidth_MaterialSpec,
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'PART_NO',
                      text: replaceLocale('Part No'),
                      width: gColdWidth_PartNo,
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MANUFACTORY',
                      text: replaceLocale('제조사'),
                      width: gColdWidth_Manufactory,
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      align: 'center',
                      width: 80,
                      dataIndex: 'UNIT_NAME',
                      text: '단위',
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'NEED_QUNTINITY',
                      text: replaceLocale('소요량'),
                      cls: 'editColumnCls',
                      editor: {
                        xtype: 'numberfield',
                        decimalPrecision: 3,
                      },
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ETC',
                      text: replaceLocale('비고'),
                      editor: {
                        xtype: 'textfield',
                      },
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'LEAD_TIME',
                      text: replaceLocale('구매소요일'),
                      editor: null,
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: replaceLocale('SAFE_INVOICE'),
                      text: '안전재고',
                      editor: null,
                      sortable: false,
                    },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'INSPECTFLAG',
                      disabled: true,
                      text: '입고</br>검사',
                      sortable: false,
                    },

                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REG_MAN_NAME',
                      align: 'center',
                      text: '최종등록자',
                      sortable: false,
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'REG_TIME',
                      text: replaceLocale('최종등록일'),
                      editor: null,
                      sortable: false,
                    },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'DELETE_FLAG',
                      disabled: true,
                      text: '삭제</br>여부',
                      sortable: false,
                    },
                  ],
                },
                {
                  xtype: 'treepanel',
                  itemId: 'tree_BOM',
                  flex: 1,
                  rootVisible: true,
                  rowLines: true,
                  useArrows: true,
                  sortableColumns: false,
                  hidden: true,
                  cls: 'treeClsDept',
                  sortableColumns: false,
                  viewConfig: {
                    enableTextSelection: true,
                    emptyText:
                      '<center>' +
                      replaceLocale('데이터가 없습니다.') +
                      '</center>',
                    getRowClass: function (record) {
                      if (record.get('DELETE_FLAG') == '1') {
                        return 'RowFontColor1';
                      } else {
                        if (record.get('OWNER_ITEM_FLAG') == '1') {
                          return 'RowBackColor5';
                        }
                      }
                    },
                  },
                  columns: [
                    {
                      xtype: 'treecolumn',
                      text: '품목명',
                      width: 300,
                      sortable: false,
                      dataIndex: 'MATERIAL_NAME',
                      renderer: 'onRenderer_Search2',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      align: 'center',
                      width: 80,
                      dataIndex: 'MATERIAL_FLAG_NAME',
                      text: '품목</br>계정',
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'CHILD_CODE',
                      text: '품목코드',
                      align: 'center',
                      width: gColdWidth_MaterialCode,
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_NAME',
                      text: '품목명',
                      width: gColdWidth_MaterialName,
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_SPEC',
                      text: '규격',
                      width: gColdWidth_MaterialSpec,
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'PART_NO',
                      text: 'Part No',
                      width: gColdWidth_PartNo,
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MANUFACTORY',
                      text: '제조사',
                      width: gColdWidth_Manufactory,
                      renderer: 'onRenderer_Search',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      align: 'center',
                      width: 80,
                      dataIndex: 'UNIT_NAME',
                      text: '단위',
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'NEED_QUNTINITY',
                      text: replaceLocale('소요량'),
                      cls: 'editColumnCls',
                      editor: {
                        xtype: 'numberfield',
                        decimalPrecision: 3,
                      },
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ETC',
                      text: '비고',
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'LEAD_TIME',
                      text: '구매소요일',
                      editor: null,
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'SAFE_INVOICE',
                      text: '안전재고',
                      editor: null,
                      sortable: false,
                    },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'INSPECTFLAG',
                      disabled: true,
                      text: '입고</br>검사',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REG_MAN_NAME',
                      align: 'center',
                      text: '최종등록자',
                      sortable: false,
                    },
                    {
                      xtype: 'datecolumn',
                      align: 'center',
                      dataIndex: 'REG_TIME',
                      text: '최종등록일',
                      sortable: false,
                    },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'DELETE_FLAG',
                      disabled: true,
                      text: '삭제</br>여부',
                      sortable: false,
                    },
                  ],
                  listeners: {
                    beforeedit: function (editor, context) {
                      if (
                        context.field === 'NEED_QUNTINITY' &&
                        context.record.get('BOM_LEVEL') === '0'
                      ) {
                        return false; // 체크 동작 비활성화
                      }
                    },
                  },
                },
              ],
            },
            {
              xtype: 'panel',
              itemId: 'grid_BOM2',
              title: '변경이력/첨부파일등록',

              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  fieldDefaults: {
                    labelWidth: 90,
                  },
                  items: [
                    {
                      xtype: 'datefield',
                      margin: '0 0 1 10',
                      itemId: 'dtFromdate',
                      format: 'Y-m-d',
                      fieldLabel: '변경일',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                      labelWidth: 90,
                      listeners: {
                        afterrender: function (value) {
                          var now = new Date();
                          this.setValue(now);
                        },
                      },
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_Savechange',
                      text: '변경사항 저장',
                      margin: '0 0 1 130',
                      ui: 'default-small',
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  items: [
                    {
                      xtype: 'textareafield',
                      name: 'BIGO',
                      itemId: 'tf_bigo',
                      width: 500,
                      fieldLabel: '비 고',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                    },
                  ],
                },
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_02',
                  flex: 1,
                  padding: '10 0 0 0',
                  title: '점검품목 내역',
                  bind: {
                    store: '{gridStore_BOM_Tap2}',
                  },
                  sortableColumns: false,
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                    getRowClass: function (record) {},
                  },
                  plugins: [
                    { ptype: 'gridexporter' },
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
                    },
                    {
                      xtype: 'datecolumn',
                      style: 'text-align:center;',
                      dataIndex: 'CHANGE_DATE',
                      text: '변경일',
                      editor: {
                        xtype: 'datefield',
                      },
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      style: 'text-align:center;',
                      dataIndex: 'BIGO',
                      text: '변경내용',
                      width: 350,
                      editor: {
                        xtype: 'textfield',
                      },
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      style: 'text-align:center;',
                      dataIndex: 'OPMAN_CODE',
                      align: 'center',
                      text: '최종 등록자',
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      style: 'text-align:center;',
                      dataIndex: 'OPTIME',
                      format: 'Y-m-d H:i',
                      width: 100,
                      text: '최종 등록일시',
                      renderer: function (value, meta, record) {
                        return Ext.util.Format.date(value, 'Y-m-d H:i');
                      },
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      style: 'text-align:center;',
                      dataIndex: 'FORM_NAME',
                      align: 'center',
                      text: '등록화면',
                      sortable: false,
                    },
                    {
                      xtype: 'actioncolumn',
                      sortable: false,
                      text: '삭제',
                      width: 55,
                      style: 'text-align:center;',
                      align: 'center',
                      autoSizeColumn: true,
                      menuDisabled: true,
                      sortable: true,
                      items: [
                        {
                          iconCls: 'x-fas fa-minus-square',
                          tooltip: '삭제',
                          style: 'margin:0 5px 0 0;',
                          handler: 'onDelete_Row',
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
