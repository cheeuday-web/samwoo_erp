Ext.define('iPlusERP.view.CO.WCO200.WCO203_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO203_VW',

  controller: 'WCO203_CT',
  viewModel: {
    type: 'WCO203_ST',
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

  tbar: [
    {
      xtype: 'fieldset',
      flex: 1,
      title: replaceLocale('상세검색'),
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
                //버튼
                //검색어
                //통합검색
                {
                  xtype: 'combobox',
                  itemId: 'combo_01',
                  margin: '0 25px 0 0',
                  fieldLabel: '거래처대분류',
                  labelAlign: 'right',
                  labelSeparator: ' ',
                  labelWidth: 80,
                  queryMode: 'local',
                  displayField: 'KIND_NAME1',
                  valueField: 'KIND_CODE1',
                  bind: {
                    store: '{cboStore_BUSINESS_KIND1}',
                  },
                  forceSelection: true,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: 'x-form-clear-trigger',
                      hidden: true,
                      hideOnReadOnly: false,
                      handler: 'onClearTriggerClick',
                    },
                  },
                },
                {
                  xtype: 'combobox',
                  itemId: 'combo_02',
                  margin: '0 25px 0 0',
                  fieldLabel: '거래처소분류',
                  labelAlign: 'right',
                  labelSeparator: ' ',
                  labelWidth: 80,
                  queryMode: 'local',
                  displayField: 'KIND_NAME2',
                  valueField: 'KIND_CODE2',
                  bind: {
                    store: '{cboStore_BUSINESS_KIND2}',
                  },
                  forceSelection: true,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: 'x-form-clear-trigger',
                      hidden: true,
                      hideOnReadOnly: false,
                      handler: 'onClearTriggerClick',
                    },
                  },
                },
                {
                  xtype: 'combobox',
                  itemId: 'combo_03',
                  margin: '0 25px 0 0',
                  fieldLabel: '사용구분',
                  labelAlign: 'right',
                  labelSeparator: ' ',
                  labelWidth: 80,
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{cboStore_DeleteFlag}',
                  },
                  value: '0',
                  forceSelection: true,
                  enableKeyEvents: true,
                  editable: false,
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
              xtype: 'fieldcontainer',
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  margin: '0 25px 0 0',
                  labelAlign: 'right',
                  labelSeparator: ' ',
                  labelWidth: 80,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  fieldLabel: replaceLocale('통합검색'),
                  emptyText: replaceLocale('거래처코드, 거래처명'),
                  enableKeyEvents: true,
                  listeners: {
                    keyup: 'onKeyUp',
                  },
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_TelNo',
                  margin: '0 25px 0 0',
                  fieldLabel: '전화번호',
                  labelAlign: 'right',
                  labelSeparator: ' ',
                  labelWidth: 80,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: 'x-form-clear-trigger',
                      handler: 'onClearTriggerClick',
                      hidden: true,
                    },
                  },
                  listeners: {
                    change: 'onChange',
                    render: function (field) {
                      this.searchField = field;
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
      title: replaceLocale('거래처현황'),
      itemId: 'gridCustomer',
      flex: 1,
      bind: '{storeCustMain}',
      stateful: true,
      stateId:
        'WCO203_gridCustomer_V1' +
        window.sessionStorage.getItem('loginFlagUser'),
      viewConfig: {
        emptyText: '<center>데이터가 없습니다.</center>',
        stripeRows: true,
        enableTextSelection: true,
        getRowClass: function (record) {
          return record.get('DELETE_FLAG') == '0' ? '' : 'textChangeColor_red';
        },
      },
      tools: [
        {
          xtype: 'button',
          itemId: 'btn_Move_WCO202_VW',
          text: '거래처마스터로 바로가기',
          margin: '0 5 0 20',
          ui: 'btnCls_other2',
          //		                            iconCls: 'x-fa fa-pencil-square-o'
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_CODE',
          text: replaceLocale('거래처코드'),
          align: 'center',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: replaceLocale('거래처명'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'BUSINESS_NO',
          text: replaceLocale('사업자번호'),
          renderer: function (value) {
            if (value.trim() != '') {
              return (
                value.substring(0, 3) +
                '-' +
                value.substring(3, 5) +
                '-' +
                value.substring(5)
              );
            }
          },
        },

        // {
        //   xtype: 'gridcolumn',
        //   style: 'text-align:center;',
        //   align: 'center',
        //   width: 80,
        //   dataIndex: 'PRESIDENT_NAME',
        //   text: replaceLocale('대표자명'),
        //   //sortable: false,
        //   menuDisabled: true,
        //   exportStyle: {
        //     // alignment: { horizontal: 'center' },
        //     width: 140,
        //   },
        // },
        {
          xtype: 'gridcolumn',
          width: 120,
          dataIndex: 'BUSINESS_STATUS_1',
          text: replaceLocale('업태'),
          exportStyle: {
            width: 200,
          },
        },
        {
          xtype: 'gridcolumn',
          width: 120,
          dataIndex: 'BUSINESS_ITEM_1',
          text: replaceLocale('종목'),
          exportStyle: {
            width: 300,
          },
        },
        {
          xtype: 'gridcolumn',
          width: 150,
          dataIndex: 'POST_CODE',
          text: replaceLocale('우편번호'),
          exportStyle: {
            // alignment: { horizontal: 'center' },
            width: 200,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 200,
          dataIndex: 'ADDRESS',
          text: '주소',
          //sortable: false,
          menuDisabled: true,
          exportStyle: {
            width: 400,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 150,
          dataIndex: 'TELEPHONE_NO',
          text: replaceLocale('전화번호'),
          //sortable: false,
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 200,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 150,
          dataIndex: 'HANDPHONE_NO',
          text: replaceLocale('이동전화'),
          //sortable: false,
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 200,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 150,
          dataIndex: 'FACSIMILE_NO',
          text: replaceLocale('팩스번호'),
          //sortable: false,
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 200,
          },
        },
        {
          xtype: 'datecolumn',
          align: 'center',
          format: 'Y-m-d',
          dataIndex: 'OPENING_DATE',
          text: replaceLocale('거래개시일'),
          width: 80,
          exportStyle: {
            // alignment: { horizontal: 'center' },
            width: 140,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 100,
          dataIndex: 'CHARGE_EMP_NAME',
          text: replaceLocale('영업담당자'),
          //sortable: false,
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 140,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 100,
          dataIndex: 'BUSINESS_KIND1_NAME',
          text: replaceLocale('거래처대분류'),
          //sortable: false,
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 140,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 100,
          dataIndex: 'BUSINESS_KIND2_NAME',
          text: replaceLocale('거래처소분류'),
          //sortable: false,
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 140,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 150,
          dataIndex: 'EMAIL_ADDRESS',
          text: replaceLocale('@이메일'),
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 300,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 150,
          dataIndex: 'HOMEPAGE',
          text: replaceLocale('@홈페이지'),
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 400,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 100,
          dataIndex: 'ESTABLISHMENT_DATE',
          text: replaceLocale('설립일'),
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 140,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 100,
          dataIndex: 'TAX_IN_FLAG_NAME',
          text: '부가세<br>포함',
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 140,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 100,
          dataIndex: 'TAX_CAL_METHOD_NAME',
          text: '부가세<br>계산방법',
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 160,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 100,
          dataIndex: 'TAX_POINT_METHOD_NAME',
          text: '부가세<br>원단위계산',
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 180,
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          width: 100,
          dataIndex: 'TAX_IN_FLAG_NAME',
          text: '부가세<br>포함',
          menuDisabled: true,
          autoSizeColumn: true,
          exportStyle: {
            width: 140,
          },
        },
        {
          xtype: 'gridcolumn',

          width: 100,
          dataIndex: 'TAX_TYPE_NAME',
          text: replaceLocale('부가세') + '<br>' + replaceLocale('종류'),

          exportStyle: {
            width: 140,
          },
        },
        {
          xtype: 'gridcolumn',
          width: 100,
          dataIndex: 'SALES_FINISH_DATE_NAME',
          text: '계산서<br>마감일',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'COUNTRY_CODE_NAME',
          text: replaceLocale('국가(Nation)'),
        },
      ],
    },
  ],
});
