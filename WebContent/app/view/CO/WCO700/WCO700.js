/***************************************************************************
 * 프로그램명 : 기준정보 > PDM 관리 > 제품별 문서등록
 * 파  일  명 : WCO700
 * 작  성  자 : 
 * 작  성  일 : 
 * 수정이력 
 *    1. 2025.01.13
 *       - 수정자   : 김유진
 *       - 수정내역 : 검색기능 수정

 * 설      명 : 제품별 문서등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO700.WCO700', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO700',

  controller: 'WCO700',
  viewModel: 'WCO700',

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
              text: '검색어',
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
                    itemId: 'SearchItemCode',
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
              // iconCls: 'x-7fa fa-caret-down',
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
                    itemId: 'cbo_MaterialFlag',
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
                    publishes: 'value',
                    forceSelection: true,
                    filterPickList: true,
                    editable: true,
                  },

                  {
                    xtype: 'tagfield',
                    itemId: 'cbo_PLANT',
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
                    itemId: 'cbo_BomFlag',
                    emptyText: 'BOM등록',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{cboStore_01}',
                    },
                    autoEl: {
                      'data-qtip': 'BOM등록',
                    },
                    value: '1',
                    forceSelection: true,
                  },
                  {
                    xtype: 'combobox',
                    itemId: 'cbo_ddd',
                    emptyText: '단종품 미포함',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{cboStore_02}',
                    },
                    value: '0',
                    autoEl: {
                      'data-qtip': '단종품 미포함',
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
              flex: 2,
              checkChangeBuffer: 300,
              enableKeyEvents: true,
              emptyText: '품목코드, 품목명, 규격',
              inputType: 'search',
            },
          ],
        },
      ],
    },
  ],

  items: [
    {
      flex: 1,
      layout: {
        type: 'border',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'gridpanel',
          itemId: 'grid_01',
          region: 'west',
          width: 450,
          minWidth: 450,
          bind: {
            store: '{store_01}',
          },
          stateful: true,
          stateId:
            'WCO700_grid_01_V2' +
            window.sessionStorage.getItem('loginFlagUser'),
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              xtype: 'gridcolumn',
              width: 50,
              dataIndex: 'BOM_FLAG',
              align: 'center',
              text: replaceLocale('표준') + '<br>' + replaceLocale('BOM'),
              renderer: function (value, meta, record) {
                if (value == '1') {
                  value = '🔵';
                } else if (value == '0') {
                  value = '❌';
                }
                return value;
              },
            },

            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_CODE',
              align: 'center',
              text: replaceLocale('품목코드'),
              width: 70,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_NAME',
              text: replaceLocale('품목명'),
            },
            {
              xtype: 'numbercolumn',
              width: 50,
              dataIndex: 'CNT1',
              text: replaceLocale('도면'),
            },
            {
              xtype: 'numbercolumn',
              width: 50,
              dataIndex: 'CNT2',
              text: replaceLocale('관리') + '<br>' + replaceLocale('문서'),
            },
            {
              text: replaceLocale('출하'),
              columns: [
                {
                  xtype: 'gridcolumn',
                  width: 80,
                  dataIndex: 'INTER_LOCK_FLAG',
                  align: 'center',
                  text: replaceLocale('인터락'),
                  renderer: function (value, meta, record) {
                    if (value == '0') {
                      meta.tdStyle =
                        'background-color:RGB(240, 240, 240);color:RGB(0, 0, 0);';
                    } else if (value == '1') {
                      meta.tdStyle =
                        'background-color:RGB(255, 0, 255);color:RGB(255, 255, 255);';
                    } else if (value == '2') {
                      meta.tdStyle =
                        'background-color:RGB(153, 153, 255);color:RGB(255, 255, 255);';
                    }
                    value = record.get('INTER_LOCK_FLAG_NAME');
                    return value;
                  },
                },
                {
                  xtype: 'actioncolumn',
                  text: replaceLocale('설정'),
                  align: 'center',
                  items: [
                    {
                      iconCls: 'fas fa-search',
                      handler: 'onSetInterLock',
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'gridcolumn',
              align: 'right',
              width: 70,
              dataIndex: 'CNT3',
              text: replaceLocale('양산검증'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_SPEC',
              text: replaceLocale('규격'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'ACDFNM',
              width: 45,
              text: replaceLocale('품목') + '<br>' + replaceLocale('계정'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PLANT_NAME',
              align: 'center',
              width: 70,
              text: replaceLocale('사업장'),
            },
            {
              xtype: 'gridcolumn',
              width: 70,
              dataIndex: 'DRAWING_FILE_MNGM_SET_FLAG',
              align: 'center',
              text: replaceLocale('도면관리'),
              renderer: function (value, meta, record) {
                if (value == '1') {
                  value = '🔵';
                } else if (value == '0') {
                  value = '❌';
                }
                return value;
              },
            },
          ],
        },
        {
          xtype: 'tabpanel',
          flex: 1,
          region: 'center',
          activeTab: 0,
          margin: '0 0 0 5',
          items: [
            {
              xtype: 'form',
              itemId: 'form_02',
              title: '제품별도면 등록',
              flex: 1,
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_02',
                  flex: 1,
                  bind: {
                    store: '{store_02}',
                  },
                  stateful: true,
                  stateId:
                    'WCO700_grid_02_V2' +
                    window.sessionStorage.getItem('loginFlagUser'),
                  sortableColumns: false,
                  tbar: [
                    {
                      xtype: 'fieldset',
                      flex: 1,
                      collapsible: true,
                      layout: {
                        type: 'vbox',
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
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 5 0 0',
                          },
                          items: [
                            {
                              xtype: 'combobox',
                              itemId: 'combo_fileGbn',
                              fieldLabel: '파일구분',
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStore_03}',
                              },
                              value: '',
                              enableKeyEvents: true,
                              listeners: {
                                select: 'onView_01',
                              },
                            },
                            {
                              xtype: 'tbspacer',
                              flex: 1,
                            },
                            {
                              xtype: 'button',
                              itemId: 'btn_AddMaterial',
                              text: replaceLocale('관리항목저장'),
                              ui: 'btnCls_other2',
                              hidden: true,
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
                            margin: '0 5 0 0',
                          },
                          items: [
                            {
                              xtype: 'combobox',
                              itemId: 'combo_MngListView',
                              fieldLabel: '관리항목보기',
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStore_04}',
                              },
                              value: '1',
                              enableKeyEvents: true,
                              listeners: {
                                select: 'onView_01',
                              },
                            },
                          ],
                        },
                        {
                          xtype: 'displayfield',
                          itemId: 'tf_Info1',
                          fieldStyle: 'font-weight:bold; color:#7092BE',
                          value:
                            "<i class='fa fa-info-circle' aria-hidden='true'></i> 구성품을 선택후 오른쪽 마우스를 클릭하여 도면파일을 등록합니다.",
                        },
                        {
                          xtype: 'displayfield',
                          itemId: 'tf_Info2',
                          fieldStyle: 'font-weight:bold; color:#FF696A',
                          value:
                            "<i class='fa fa-info-circle' aria-hidden='true'></i> 구성품중에 [입고 Inter-Lock이 설정되어 있을 경우, [승인원] 파일이 등록되어 있지 않으면, 가입고 등록이 불가능합니다.",
                        },
                      ],
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                    },
                    {
                      dataIndex: 'BOM_LEVEL',
                      text: replaceLocale('레벨'),
                      align: 'center',
                      width: 40,
                      locked: true,
                    },
                    {
                      dataIndex: 'BOM_FLAG_NAME',
                      align: 'center',
                      text:
                        replaceLocale('구성품') +
                        '<br>' +
                        replaceLocale('구분'),
                      locked: true,
                    },
                    {
                      dataIndex: 'MATERIAL_FLAG_NAME',
                      align: 'center',
                      text: replaceLocale('품목계정'),
                      locked: true,
                    },
                    {
                      dataIndex: 'CHILD_CODE',
                      text: replaceLocale('구성품코드'),
                      align: 'center',
                      locked: true,
                    },
                    {
                      dataIndex: 'MATERIAL_NAME',
                      text: replaceLocale('구성품명'),
                      locked: true,
                    },

                    {
                      dataIndex: 'MATERIAL_SPEC',
                      text: replaceLocale('규격'),
                    },
                    {
                      dataIndex: 'MANUFACTORY',
                      text: replaceLocale('제조사'),
                    },

                    {
                      dataIndex: 'UNIT_NAME',
                      text: replaceLocale('단위'),
                      align: 'center',
                      width: 60,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'NEED_QUANTITY',
                      text: replaceLocale('단위소요량'),
                      width: 110,
                    },
                    {
                      dataIndex: 'DOCU_GBN',
                      text: replaceLocale('파일구분'),
                      renderer: function (value, meta, record) {
                        if (value == '0') {
                          value = '도면';
                        } else if (value == '1') {
                          value = '승인원';
                        } else {
                          value = '';
                        }

                        return value;
                      },
                    },
                    {
                      dataIndex: 'DOCU_NAME',
                      text: replaceLocale('파일명'),
                      width: 400,
                      renderer: function (value, meta, record) {
                        if (record.get('DOCU_NAME') != '파일없이 등록') {
                          meta.tdStyle = 'color:blue;font-weight:bold;';
                        } else {
                          meta.tdStyle = 'color:red;font-weight:bold;';
                        }
                        // return value;

                        var FILE_EXT = record.get('FILE_EXT');
                        if (FILE_EXT == 'pdf') {
                          value = '<i class="far fa-file-pdf"></i> ' + value;
                        } else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
                          value = '<i class="far fa-file-excel"></i> ' + value;
                        } else if (FILE_EXT == 'zip') {
                          value =
                            '<i class="far fa-file-archive"></i> ' + value;
                        } else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
                          value = '<i class="far fa-file-word"></i> ' + value;
                        } else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
                          value =
                            '<i class="far fa-file-powerpoint"></i> ' + value;
                        } else if (FILE_EXT == 'txt') {
                          value = '<i class="far fa-file-alt"></i> ' + value;
                        } else if (
                          FILE_EXT == 'jpg' ||
                          FILE_EXT == 'jpeg' ||
                          FILE_EXT == 'png' ||
                          FILE_EXT == 'bmp' ||
                          FILE_EXT == 'gif'
                        ) {
                          value = '<i class="far fa-file-image"></i>' + value;
                        } else {
                          // value = '<i class="far fa-file"></i> ' + value;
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

                        // if (record.get('REG_CODE').trim() != gUserId) {
                        //     if (record.get('ME_VIEW_FLAG') == 0) {
                        //         value = value + ' <img src=resources/images/new2.png>';
                        //     }
                        // }
                        return '<div class="docuLink_css">' + value + '</div>';
                      },
                    },
                    {
                      dataIndex: 'INTER_LOCK_INPUT_NAME',
                      text:
                        replaceLocale('입고') +
                        '<br>' +
                        replaceLocale('인터락'),
                      align: 'center',
                      renderer: function (value, meta, record) {
                        if (
                          value &&
                          (record.get('INTER_LOCK_INPUT_FLAG') == '0' ||
                            record.get('INTER_LOCK_INPUT_FLAG') == '1')
                        ) {
                          meta.tdStyle = 'background-color:#D0CCFF;color:#fff;';
                        } else {
                          meta.tdStyle = 'background-color:#eee;color:#000;';
                        }

                        return value;
                      },
                    },

                    {
                      dataIndex: 'DOCU_VERSION',
                      text: replaceLocale('Ver'),
                      align: 'center',
                      width: 45,
                    },
                    {
                      dataIndex: 'CATA_GBN_NAME',
                      text: replaceLocale('용도'),
                      width: 45,
                    },
                    {
                      dataIndex: 'BIGO',
                      text: replaceLocale('비고'),
                    },
                    {
                      dataIndex: 'BASE_NAME',
                      align: 'center',
                      text: replaceLocale('등록자'),
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'OPTIME',
                      format: 'Y/m/d H:i',
                      width: 125,
                      text: replaceLocale('등록시간'),
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'form',
              itemId: 'form_03',
              title: '제품별관리문서 등록',
              flex: 1,
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_03',
                  flex: 1,
                  bind: {
                    store: '{store_03}',
                  },
                  stateful: true,
                  stateId:
                    'WCO700_grid_03_V2' +
                    window.sessionStorage.getItem('loginFlagUser'),

                  selModel: {
                    type: 'spreadsheet',
                    columnSelect: true,
                    extensible: false,
                  },

                  plugins: [
                    {
                      ptype: 'cellediting',
                      clicksToEdit: 1,
                      listeners: {
                        edit: function (editor, context) {
                          if (context.record.get(context.field)) {
                            context.record.set('SELECT', true);
                          }
                        },
                      },
                    },
                    {
                      ptype: 'gridexporter',
                    },
                    {
                      ptype: 'clipboard',
                    },
                  ],
                  tbar: [
                    {
                      xtype: 'fieldset',
                      flex: 1,
                      collapsible: true,
                      layout: {
                        type: 'vbox',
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
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 5 0 0',
                          },
                          items: [
                            {
                              xtype: 'combobox',
                              itemId: 'combo_MngfolderListView',
                              fieldLabel: '관리폴더보기',
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStore_05}',
                              },
                              value: '0',
                              enableKeyEvents: true,
                              listeners: {
                                select: 'onView_02',
                              },
                            },
                            {
                              xtype: 'tbspacer',
                              flex: 1,
                            },
                            {
                              xtype: 'button',
                              itemId: 'btnMngFolderSave',
                              text: replaceLocale('관리폴더저장'),
                              ui: 'btnCls_other2',
                            },
                            {
                              xtype: 'button',
                              itemId: 'btnMngFolderDelete',
                              text: replaceLocale('관리폴더삭제'),
                              ui: 'btnCls_other2',
                            },
                          ],
                        },
                        {
                          xtype: 'displayfield',
                          itemId: 'tf_Info2',
                          fieldStyle: 'font-weight:bold; color:#FF696A',
                          value:
                            "<i class='fa fa-info-circle' aria-hidden='true'></i> 선택한 제품이 [출하 Inter-Lock]이 설정되어 있을 경우, [양산 검증 보고서]가 등록되어 있지 않으면, 제품 출하가 불가능 합니다.",
                        },
                      ],
                    },
                  ],

                  columns: [
                    // {
                    //   xtype: 'rownumberer',
                    // },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'SELECT',
                      text: replaceLocale('선택'),
                      locked: true,
                    },
                    {
                      dataIndex: 'FOLDER_NAME',
                      text: replaceLocale('관리폴더'),
                      width: 220,
                      editor: null,
                      locked: true,
                      renderer: function (value, meta, record) {
                        if (record.get('FOLDER_CODE_TCO403I') !== '') {
                          meta.tdStyle = 'font-weight:bold;';
                        }
                        return value;
                      },
                    },

                    {
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('계획'),
                      columns: [
                        {
                          xtype: 'datecolumn',
                          dataIndex: 'PLAN_S_DATE',
                          text: replaceLocale('시작일'),
                          cls: 'editColumnCls',
                        },
                        {
                          xtype: 'datecolumn',
                          dataIndex: 'PLAN_E_DATE',
                          text: replaceLocale('종료일'),
                          cls: 'editColumnCls',
                        },
                      ],
                    },
                    {
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('실행'),
                      columns: [
                        {
                          xtype: 'datecolumn',
                          dataIndex: 'EXE_S_DATE',
                          text: replaceLocale('시작일'),
                          cls: 'editColumnCls',
                        },
                        {
                          xtype: 'datecolumn',
                          dataIndex: 'EXE_E_DATE',
                          text: replaceLocale('종료일'),
                          cls: 'editColumnCls',
                        },
                      ],
                    },

                    {
                      dataIndex: 'FOLDER_CHARGER_NAME',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('담당자'),
                      align: 'center',
                      cls: 'editColumnCls',
                      width: 80,
                      editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                        allowBlank: false,
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            handler: 'onSearch_USE_EMP_NAME',
                          },
                        },
                      },
                    },

                    {
                      dataIndex: 'DEPARTMENT_NAME',
                      text: replaceLocale('담당부서'),
                      align: 'center',
                      editor: null,
                    },

                    {
                      dataIndex: 'FILE_EXT',
                      text: replaceLocale('확장자'),
                      width: 55,
                      editor: null,
                    },

                    {
                      dataIndex: 'DOCU_NAME',
                      text: replaceLocale('문서명'),
                      editor: null,
                      width: 300,
                      renderer: function (value, meta, record) {
                        if (record.get('DOCU_NAME') != '파일없이 등록') {
                          meta.tdStyle = 'color:blue;font-weight:bold;';
                        } else {
                          meta.tdStyle = 'color:red;font-weight:bold;';
                        }
                        // return value;

                        var FILE_EXT = record.get('FILE_EXT');
                        if (FILE_EXT == 'pdf') {
                          value = '<i class="far fa-file-pdf"></i> ' + value;
                        } else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
                          value = '<i class="far fa-file-excel"></i> ' + value;
                        } else if (FILE_EXT == 'zip') {
                          value =
                            '<i class="far fa-file-archive"></i> ' + value;
                        } else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
                          value = '<i class="far fa-file-word"></i> ' + value;
                        } else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
                          value =
                            '<i class="far fa-file-powerpoint"></i> ' + value;
                        } else if (FILE_EXT == 'txt') {
                          value = '<i class="far fa-file-alt"></i> ' + value;
                        } else if (
                          FILE_EXT == 'jpg' ||
                          FILE_EXT == 'jpeg' ||
                          FILE_EXT == 'png' ||
                          FILE_EXT == 'bmp' ||
                          FILE_EXT == 'gif'
                        ) {
                          value = '<i class="far fa-file-image"></i>' + value;
                        } else {
                          // value = '<i class="far fa-file"></i> ' + value;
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

                        // if (record.get('REG_CODE').trim() != gUserId) {
                        //     if (record.get('ME_VIEW_FLAG') == 0) {
                        //         value = value + ' <img src=resources/images/new2.png>';
                        //     }
                        // }
                        return '<div class="docuLink_css">' + value + '</div>';
                      },
                    },

                    {
                      dataIndex: 'DOCU_VERSION',
                      text: replaceLocale('Ver'),
                      align: 'center',
                      width: 50,
                      editor: null,
                    },

                    {
                      dataIndex: 'CATA_GBN_NAME',
                      text: replaceLocale('용도'),
                      width: 70,
                      editor: null,
                    },
                    {
                      dataIndex: 'BIGO',
                      text: replaceLocale('비고'),
                      width: 150,
                      editor: null,
                    },
                    {
                      dataIndex: 'BASE_NAME',
                      text: replaceLocale('등록자'),
                      align: 'center',
                      width: 55,
                      editor: null,
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'OPTIME',
                      text: replaceLocale('등록일시'),
                      editor: null,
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
