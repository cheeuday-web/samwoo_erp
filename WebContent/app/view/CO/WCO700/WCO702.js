/***************************************************************************
 * 프로그램명 : 기준정보 > PDM 관리 > 문서통합검색
 * 파  일  명 : WCO700
 * 작  성  자 : 
 * 작  성  일 : 
 * 수정이력 
 *    1. 2025.01.13
 *       - 수정자   : 김유진
 *       - 수정내역 : 검색기능 수정

 * 설      명 : 문서통합검색 view
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO700.WCO702', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO702',
  controller: 'WCO702',
  viewModel: 'WCO702',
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
                    itemId: 'searchMaterialCode',
                    emptyText: '제품코드',
                    autoEl: {
                      'data-qtip': '제품코드',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchMaterialName',
                    emptyText: '제품명',
                    autoEl: {
                      'data-qtip': '제품명',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchMaterialSpec',
                    emptyText: '제품규격',
                    autoEl: {
                      'data-qtip': '제품규격',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchChildCode',
                    emptyText: '구성품코드',
                    autoEl: {
                      'data-qtip': '구성품코드',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchChildName',
                    emptyText: '구성품명',
                    autoEl: {
                      'data-qtip': '구성품명',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchChildSpec',
                    emptyText: '구성품규격',
                    autoEl: {
                      'data-qtip': '구성품규격',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchMngFolderName',
                    emptyText: '관리폴더명',
                    autoEl: {
                      'data-qtip': '관리폴더명',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchDocuName',
                    emptyText: '파일명',
                    autoEl: {
                      'data-qtip': '파일명',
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
                    publishes: 'value',
                    forceSelection: true,
                    filterPickList: true,
                    editable: true,
                  },

                  {
                    xtype: 'tagfield',
                    itemId: 'cboUseType',
                    emptyText: '용도',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{cboStore_UseType}',
                    },
                    autoEl: {
                      'data-qtip': '용도',
                    },
                    publishes: 'value',
                    forceSelection: true,
                    filterPickList: true,
                    editable: true,
                  },
                  {
                    xtype: 'combobox',
                    itemId: 'cboBomFlag',
                    emptyText: '파일구분',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{cboStore_03}',
                    },
                    autoEl: {
                      'data-qtip': '파일구분',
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
                        itemId: 'btn_SearchReset',
                        ui: 'btnCls_other3',
                        text: replaceLocale('초기화'),
                      },
                    ],
                  },
                ],
              },
            },
          ],
        },
      ],
    },
  ],
  items: [
    {
      xtype: 'gridpanel',
      title: replaceLocale('문서통합검색'),
      itemId: 'grid_01',
      flex: 1,
      bind: {
        store: '{store_01}',
      },
      stateful: true,
      stateId:
        'WCO702_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          dataIndex: 'DOCU_GBN',
          text: replaceLocale('파일') + '<br>' + replaceLocale('구분'),
          align: 'center',
          renderer: function (value, meta, record) {
            if (value == '0') {
              value = '도면';
            } else {
              value = '승인원';
            }
            return value;
          },
          width: 55,
        },
        {
          dataIndex: 'DOCU_NAME',
          text: replaceLocale('파일명'),
          width: 300,
          renderer: function (value, meta, record) {
            if (record.get('DOCU_NAME') != '파일없이 등록') {
              meta.tdStyle = 'color:blue;font-weight:bold;';
            } else {
              meta.tdStyle = 'color:red;font-weight:bold;';
            }

            var FILE_EXT = record.get('FILE_EXT');
            if (FILE_EXT == 'pdf') {
              value =
                '<i class="far fa-file-pdf" style="font-size:14px;"></i> ' +
                value;
            } else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
              value =
                '<i class="far fa-file-excel" style="font-size:14px;"></i> ' +
                value;
            } else if (FILE_EXT == 'zip') {
              value =
                '<i class="far fa-file-archive" style="font-size:14px;"></i> ' +
                value;
            } else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
              value =
                '<i class="far fa-file-word" style="font-size:14px;"></i> ' +
                value;
            } else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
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
                '<i class="far fa-file-image" style="font-size:14px;"></i>' +
                value;
            } else {
              value =
                '<i class="far fa-file" style="font-size:14px;"></i> ' + value;
            }

            if (Number(record.get('FILE_SIZE')) > 0) {
              value =
                value +
                ' (' +
                number_with_delimiter(
                  number_to_human_size(Number(record.get('FILE_SIZE')))
                ) +
                ')';
            }

            return '<div class="docuLink_css">' + value + '</div>';
          },
        },
        {
          dataIndex: 'DOCU_VERSION',
          text: replaceLocale('Ver'),
          width: 45,
          align: 'center',
        },
        {
          dataIndex: 'CATA_GBN_NAME',
          text: replaceLocale('용도'),
          align: 'center',
        },
        {
          text: replaceLocale('제품'),
          columns: [
            {
              dataIndex: 'MAT_CD',
              text: replaceLocale('품목코드'),
              width: 90,
              align: 'center',
            },
            {
              dataIndex: 'MAT_NM',
              text: replaceLocale('품목명'),
              width: 100,
            },
            {
              dataIndex: 'MAT_SPEC',
              text: replaceLocale('규격'),
              width: 150,
            },
          ],
        },
        {
          text: replaceLocale('구성품'),
          columns: [
            {
              dataIndex: 'BOM_CD',
              text: replaceLocale('품목코드'),
              width: 90,
              align: 'center',
            },
            {
              dataIndex: 'BOM_NM',
              text: replaceLocale('품목명'),
              width: 100,
            },
            {
              dataIndex: 'BOM_SPEC',
              text: replaceLocale('규격'),
              width: 150,
            },
          ],
        },
        {
          dataIndex: 'FOLDER_NAME',
          text: replaceLocale('관리폴더'),
          width: 300,
        },
        {
          dataIndex: 'REG_USER',
          text: replaceLocale('등록자'),
          align: 'center',
          width: 90,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'REG_TIME',
          text: replaceLocale('등록일시'),
          editor: null,
          format: 'Y/m/d H:i',
          width: 125,
        },
        // {
        //     dataIndex: '',
        //     text: replaceLocale('열람정보'),
        // },
      ],
    },
  ],
});
