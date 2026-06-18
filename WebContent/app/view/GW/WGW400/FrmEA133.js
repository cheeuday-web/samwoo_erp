Ext.define('iPlusERP.view.WGW400.FrmEA133', {
  extend: 'Ext.panel.Panel',
  xtype: 'FrmEA133',

  controller: 'FrmEA133',
  viewModel: {
    type: 'FrmEA133',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],

  layout: {
    type: 'vbox',
    align: 'stretch',
  },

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
              itemId: 'btn_SearchDate01',
              dfLink: 'df_Search01',
              text: '기안일',
              iconAlign: 'right',
              ui: 'btnCls_other3',
              ytype: true,
              menu: {
                plain: true,
                items: [
                  { text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
                  { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                  { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                  { text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
                  { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                  { xtype: 'menuseparator' },
                  { text: '직접입력' },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_FromDate',
                    emptyText: 'From',
                    width: 120,
                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                    padding: '5 0',
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_ToDate',
                    emptyText: 'To',
                    width: 120,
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
              itemId: 'btn_SearchDate02',
              dfLink: 'df_Search02',
              text: '작성일',
              iconAlign: 'right',
              ui: 'btnCls_other3',
              ytype: true,
              menu: {
                plain: true,
                items: [
                  { text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
                  { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                  { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                  { text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
                  { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                  { xtype: 'menuseparator' },
                  { text: '직접입력' },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search02_FromDate',
                    emptyText: 'From',
                    width: 120,
                    padding: '5 0',
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search02_ToDate',
                    emptyText: 'To',
                    width: 120,
                  },
                  {
                    xtype: 'button',
                    itemId: 'btn_Apply2',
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
              text: '검색어',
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
                    itemId: 'tf_EA_EXE_ID',
                    emptyText: '관리번호',
                    inputAttrTpl: "data-qtip='관리번호'",
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'tf_REG_MAN_NAME',
                    emptyText: '기안자',
                    inputAttrTpl: "data-qtip='기안자'",
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'tf_TITLE_NAME',
                    emptyText: '제목',
                    inputAttrTpl: "data-qtip='제목'",
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'tf_CUSTOMER_NAME',
                    emptyText: '거래처',
                    inputAttrTpl: "data-qtip='거래처'",
                    enableKeyEvents: true,
                    hidden: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'tf_MATERIAL_CODE',
                    emptyText: '품목코드',
                    inputAttrTpl: "data-qtip='품목코드'",
                    enableKeyEvents: true,
                    hidden: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'tf_MATERIAL_NAME',
                    emptyText: '품목명',
                    inputAttrTpl: "data-qtip='품목명'",
                    enableKeyEvents: true,
                    hidden: true,
                  },
                  {
                    xtype: 'toolbar',
                    padding: '5 0',
                    items: [
                      {
                        xtype: 'button',
                        itemId: 'btn_Search',
                        ui: 'btnCls_other2',
                        text: replaceLocale('검색'),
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
                    xtype: 'tagfield',
                    itemId: 'cbo_STATUS_GBN1',
                    emptyText: '결재상태',
                    autoEl: {
                      'data-qtip': '결재상태',
                    },
                    queryMode: 'local',
                    displayField: 'STATUS_GBN_NAME',
                    valueField: 'STATUS_GBN',
                    bind: {
                      store: '{cboStore_STATUS_GBN1}',
                    },
                    publishes: 'value',
                    filterPickList: true,
                    editable: true,
                  },
                  {
                    xtype: 'combo',
                    itemId: 'cbo_STATUS_GBN2',
                    emptyText: '인사담당자 확인구분',
                    queryMode: 'local',
                    displayField: 'STATUS_GBN_NAME',
                    valueField: 'STATUS_GBN',
                    bind: {
                      store: '{cboStore_STATUS_GBN2}',
                    },
                    inputAttrTpl: "data-qtip='인사담당자 확인구분'",
                    value: '2',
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
          ],
        },
      ],
    },
  ],

  items: [
    {
      xtype: 'grid',
      title: replaceLocale('근태신청서 현황'),
      itemId: 'gridFrmEA133_01',
      flex: 1,
      bind: {
        store: '{store_01}',
      },
      stateId:
        'FrmEA133_gridFrmEA133_01_V2' +
        window.sessionStorage.getItem('loginFlagUser'),
      stateful: true,
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          text: replaceLocale('담당<br>확인'),
          width: 80,
          align: 'center',
          dataIndex: 'INSA_FLAG',
          renderer: function (value, meta, record) {
            if (value) {
              meta.tdStyle = 'background-color:#03CF5D;color:#fff;';
              value = '확인';
            } else {
              meta.tdStyle = 'background-color: #32404E;color:#fff;';
              value = '미확인';
            }
            return value;
          },
        },
        {
          text: replaceLocale('근태<br>반영'),
          width: 50,
          align: 'center',
          dataIndex: 'APP_FLAG',
          renderer: function (value, meta, record) {
            if (value) {
              meta.tdStyle = 'background-color:#03CF5D;color:#fff;';
              value = '반영';
            } else {
              meta.tdStyle = 'background-color: #32404E;color:#fff;';
              value = '미반영';
            }
            return value;
          },
        },
        {
          text: replaceLocale('결재상태'),
          width: 70,
          align: 'center',
          dataIndex: 'STATUS_GBN_NAME',
          renderer: 'onRendererGbnName',
          filter: 'list',
        },
        {
          text: replaceLocale('관리번호'),
          align: 'center',
          width: 110,
          dataIndex: 'EA_EXE_ID',
        },
        {
          text: replaceLocale('완료<br>상태'),
          width: 50,
          align: 'center',
          dataIndex: 'END_FLAG_NAME',
        },
        // {
        // 	text: '작성일',
        // 	width: 100,
        // 	align: 'center',
        // 	sortable: true,
        // 	dataIndex: 'REG_DATE',
        // 	renderer: function(value) {
        // 		if (value.replace(/\s/g,"") != "") {
        // 			value = value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8);
        // 		}
        // 		return value;
        // 	}
        // },
        {
          text: replaceLocale('기안일'),
          align: 'center',
          dataIndex: 'TWF_DATE',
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
          text: replaceLocale('작성자'),
          align: 'center',
          dataIndex: 'REG_MAN_NAME',
        },
        {
          text: replaceLocale('신청자'),
          align: 'center',
          dataIndex: 'EMP_NAMES',
        },
        {
          text: replaceLocale('신청기간'),
          width: 175,
          align: 'center',
          dataIndex: 'ISSUE_DATS',
        },
        {
          width: 35,
          align: 'center',
          dataIndex: 'DOCU_CNT',
          renderer: function (value) {
            if (value > 0) {
              value =
                '<i class="fa fa-paperclip" aria-hidden="true" style="font-size:14px;"></i>';
              return value;
            }
          },
        },
        {
          text: replaceLocale('제목'),
          width: 300,
          align: 'left',
          dataIndex: 'EA_TITLE',
          renderer: function (value, meta, record, rowIndex) {
            var TXT_CNT = record.get('TXT_CNT');
            var AFTER_CNT = record.get('AFTER_CNT');
            if (checkingExists(TXT_CNT) || checkingExists(AFTER_CNT)) {
              value =
                '<i class="fa fa-file-image-o" aria-hidden="true" style="font-size:14px;"></i> ' +
                value;
            } else {
              value =
                '<i class="fa fa-file-text-o" aria-hidden="true" style="font-size:14px;"></i> ' +
                value;
            }
            return value;
          },
        },
        {
          xtype: 'actioncolumn',
          text: replaceLocale('보기'),
          items: [
            {
              iconCls: 'x-fas fa-search',
              handler: 'onViewApp',
            },
          ],
        },
        // {
        // 	text: '확인일',
        // 	width: 100,
        // 	align: 'center',
        // 	sortable: true,
        // 	dataIndex: 'INSA_CNFRM_TIME',
        // 	renderer: function(value) {
        // 		if (value.replace(/\s/g,"") != "") {
        // 			value = value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8);
        // 		}
        // 		return value;
        // 	}
        // },
        {
          text: replaceLocale('인사담당자'),
          width: 80,
          align: 'center',
          dataIndex: 'INSA_EMP_NAME',
        },
        {
          text: replaceLocale('메모'),
          flex: 1,
          align: 'left',
          dataIndex: 'INSA_BIGO',
        },
      ],
    },
  ],
});
