Ext.define('iPlusERP.view.HR.HR300.WHR327_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WHR327_VW',
  requires: [
    'iPlusERP.controller.HR.WHR300.WHR327_CT',
    'iPlusERP.store.HR.WHR300.WHR327_ST',
  ],
  controller: 'WHR327_CT',

  viewModel: {
    type: 'WHR327_ST',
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
                  xtype: 'combobox',
                  itemId: 'WHR327_VW_cboFactory',
                  fieldLabel: replaceLocale('회사명'),
                  editable: false,
                  queryMode: 'local',
                  displayField: 'CODE_NAME_FULL',
                  valueField: 'CODE_ID2',
                  bind: {
                    store: '{cboStore_Factory}'
                  }
                }
              ],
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
                  xtype: 'combobox',
                  itemId: 'WHR327_VW_cboJiGroup',
                  fieldLabel: replaceLocale('급여지급군'),
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{cboStore_JiGroup}'
                  },
                  editable: true,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: 'x-form-clear-trigger',
                      hidden: true,
                      hideOnReadOnly: false,
                      handler: 'onClearTrigger'
                    }
                  }
                }
              ],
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
                  xtype: 'textfield',
                  id: 'WHR327_VW_tfTotalSearch',
                  itemId: 'WHR327_VW_tfTotalSearch',
                  fieldLabel: replaceLocale('통합검색'),
                  inputType: 'search',
                  checkChangeBuffer: 300,
                  enableKeyEvents: true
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
              fieldLabel: replaceLocale('적용년도'),
              labelWidth: 90,
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0'
              },
              items: [
                {
                  xtype: 'button',
                  itemId: 'WHR327_VW_Previous',
                  width: 30,
                  iconCls: 'x-fa fa-angle-left'
                },
                {
                  xtype: 'textfield',
                  itemId: 'WHR327_VW_yymm',
                  name: 'searchField',
                  width: 99,
                  value: yyyy,
                  fieldStyle: 'text-align:center;'
                },
                {
                  xtype: 'button',
                  itemId: 'WHR327_VW_Next',
                  width: 30,
                  iconCls: 'x-fa fa-angle-right'
                }
              ]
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
                  xtype: 'combobox',
                  itemId: 'WHR327_VW_cboPayType',
                  fieldLabel: replaceLocale('급여형태'),
                  labelWidth: 90,
                  queryMode: 'local',
                  displayField: 'PAY_TYPE_NAME',
                  valueField: 'PAY_TYPE_CODE',
                  bind: {
                    store: '{cboStore_PayType}'
                  },

                  editable: true,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: 'x-form-clear-trigger',
                      hidden: true,
                      hideOnReadOnly: false,
                      handler: 'onClearTrigger'
                    }
                  }
                }
              ],
            }
          ],
        },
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
                  xtype: 'datefield',
                  itemId: 'WHR327_VW_CREATE_DATE',
                  fieldLabel: replaceLocale('생성월일'),
                  beforeLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                  ],
                  format: 'Y-m-d',
                  enableKeyEvents: true,
                  editable: false,
                  value: new Date(),
                }
              ],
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
                  xtype: 'combobox',
                  itemId: 'WHR327_VW_cboWG',
                  fieldLabel: replaceLocale('근무조'),
                  editable: false,
                  queryMode: 'local',
                  displayField: 'WG_NAME',
                  valueField: 'WG_CODE',
                  editable: true,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: 'x-form-clear-trigger',
                      hidden: true,
                      hideOnReadOnly: false,
                      handler: 'onClearTrigger'
                    }
                  },
                  bind: {
                    store: '{cboStore_WorkForce}'
                  }
                }
              ],
            }
          ],
        },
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
                  xtype: 'radiogroup',
                  itemId: 'YC_CAL_GBN',
                  items: [
                    {
                      xtype: 'radiofield',
                      itemId: 'YC_CAL_GBN1',
                      name: 'YC_CAL_GBN',
                      margin: '0 10 0 0',
                      boxLabel: replaceLocale('입사일기준 생성'),
                    },
                    {
                      xtype: 'radiofield',
                      itemId: 'YC_CAL_GBN2',
                      name: 'YC_CAL_GBN',
                      margin: '0 10 0 0',
                      boxLabel: replaceLocale('회계년기준 생성'),
                    },
                  ],
                }
              ],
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
                  xtype: 'combobox',
                  itemId: 'cboRetire',
                  fieldLabel: replaceLocale('퇴직여부'),
                  editable: false,
                  queryMode: 'local',
                  displayField: 'NAME',
                  valueField: 'CODE',
                  editable: true,
                  enableKeyEvents: true,
                  value: '0',
                  triggers: {
                    clear: {
                      cls: 'x-form-clear-trigger',
                      hidden: true,
                      hideOnReadOnly: false,
                      handler: 'onClearTrigger'
                    }
                  },
                  bind: {
                    store: '{cboStore_Retire}'
                  }
                },
                {
                  xtype: 'button',
                  itemId: 'WHR327_VW_btnCreate',
                  margin: '0 1 0 0 ',
                  ui: 'btnCls_other2',
                  text: replaceLocale('연차생성'),
                  hidden: false,
                }
              ],
            }
          ],
        },
      ],
    },
  ],

  items: [
    {
      xtype: 'grid',
      itemId: 'WHR327_VW_grid_01',
      reference: 'grid_01',
      title: replaceLocale('연차관리'),
      margin: '0 5 10 5',
      scrollable: true,
      bind: {
        store: '{store_01}'
      },
      selModel: 'cellmodel',
      columnLines: true,
      plugins: [
        {
          ptype: 'cellediting',
          clicksToEdit: 1,
          listeners: {
            edit: function (editor, context) {
              var record = context.record;

              // 수정 발생 시 체크박스 자동 체크
              record.set('SELECT_FLAG', true);
            }
          }
        }
      ],
      viewConfig: {
        emptyText: '<center>데이터가 없습니다.</center>',
        stripeRows: false,
        enableTextSelection: true,
        getRowClass: function (record) {
          if (parseInt(record.get('ROW_NUM')) % 2 != 0) {
            return 'RowBackColorHR5';
          }

          return '';
        }
      },
      columns: [
        {
          xtype: 'rownumberer'
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'SELECT_FLAG',
          width: 50,
          text: replaceLocale('선택'),
          menuDisabled: true,
          sortable: false,
          headerCheckbox: true,
          listeners: {
            beforecheckchange: 'onbeforecheckchange',
            headercheckchange: 'onHeaderCheckChange',
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'left',
          sortable: true,
          menuDisabled: true,
          text: replaceLocale('부서명'),
          width: 120,
          dataIndex: 'DEPARTMENT_NAME',
        },
        {
          xtype: 'gridcolumn',
          sortable: true,
          menuDisabled: true,
          text: replaceLocale('사원번호'),
          width: gColdWidth_EmpNo,
          dataIndex: 'EMPLOYEE_NO',
        },
        {
          xtype: 'gridcolumn',
          sortable: true,
          menuDisabled: true,
          text: replaceLocale('직위'),
          width: 120,
          dataIndex: 'LEVEL_NAME',
        },
        {
          xtype: 'gridcolumn',
          align: 'left',
          sortable: true,
          menuDisabled: true,
          text: replaceLocale('사원성명'),
          width: gColdWidth_BaseNmHR,
          dataIndex: 'BASE_NAME',
        },
        {
          xtype: 'gridcolumn',
          text: replaceLocale('입사일'),
          width: gColdWidth_Date,
          align: 'center',
          width: 100,
          menuDisabled: true,
          sortable: true,
          dataIndex: 'JOIN_DATE',
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'center',
          dataIndex: 'APPLY_DATE',
          text: replaceLocale('연차적용기간'),
          width: 200,
          menuDisabled: true,
          sortable: false,
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'end',
          dataIndex: 'KS_YEAR',
          text: replaceLocale('근속년수'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          format: '00',
        },

        {
          xtype: 'numbercolumn',
          style: 'text-align:center;',
          align: 'end',
          dataIndex: 'FROM_RESTYEAR',
          text: replaceLocale('전년도<br>이월연차'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          format: '00.0',
          editor: {
            xtype: 'numberfield',
            fieldStyle: 'text-align:right;',
            decimalPrecision: 1,
            selectOnFocus: true,
            hideTrigger: true,
            keyNavEnabled: false,
            mouseWheelEnabled: false,
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIndex,
            colIndex,
            store,
            view
          ) {
            if (Number(value) == 0 || value == null) {
              return '';
            } else {
              return value;
            }
          },
        },
        {
          xtype: 'numbercolumn',
          style: 'text-align:center;',
          align: 'end',
          dataIndex: 'T_PAYYEAR1',
          text: replaceLocale('기본연차'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          format: '00',
          editor: {
            xtype: 'numberfield',
            fieldStyle: 'text-align:right;',
            decimalPrecision: 0,
            minValue: 0,
            selectOnFocus: true,
            hideTrigger: true,
            keyNavEnabled: false,
            mouseWheelEnabled: false,
          },
        },
        {
          xtype: 'numbercolumn',
          style: 'text-align:center;',
          align: 'end',
          dataIndex: 'T_PAYYEAR2',
          text: replaceLocale('근속연차'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          format: '00',
          editor: {
            xtype: 'numberfield',
            fieldStyle: 'text-align:right;',
            decimalPrecision: 0,
            minValue: 0,
            selectOnFocus: true,
            hideTrigger: true,
            keyNavEnabled: false,
            mouseWheelEnabled: false,
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIndex,
            colIndex,
            store,
            view
          ) {
            if (Number(value) == 0 || value == null) {
              return '';
            } else {
              return value;
            }
          },
        },
        {
          xtype: 'numbercolumn',
          style: 'text-align:center;',
          align: 'end',
          dataIndex: 'T_PAYYEAR',
          text: replaceLocale('총사용<br>가능연차'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          format: '00.0',
          editor: {
            xtype: 'numberfield',
            fieldStyle: 'text-align:right;',
            decimalPrecision: 1,
            minValue: 0,
            selectOnFocus: true,
            hideTrigger: true,
            keyNavEnabled: false,
            mouseWheelEnabled: false,
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIndex,
            colIndex,
            store,
            view
          ) {
            var newvalue;
            newvalue =
              "<span style='color:black; font-weight:bold' >" +
              value +
              '</span>';
            return newvalue;
          },
        },
        {
          xtype: 'numbercolumn',
          style: 'text-align:center;',
          align: 'end',
          dataIndex: 'USED_PAYYEAR',
          text: replaceLocale('사용한연차'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          format: '00.0',
          editor: {
            xtype: 'numberfield',
            fieldStyle: 'text-align:right;',
            decimalPrecision: 1,
            minValue: 0,
            selectOnFocus: true,
            hideTrigger: true,
            keyNavEnabled: false,
            mouseWheelEnabled: false,
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIndex,
            colIndex,
            store,
            view
          ) {
            var newvalue;
            newvalue =
              "<span style='color:red; font-weight:bold' >" +
              value +
              '</span>';
            return newvalue;
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'end',
          dataIndex: 'REST_PAYYEAR',
          text: replaceLocale('잔여연차'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          format: '00.0',
          renderer: function (
            value,
            metaData,
            record,
            rowIndex,
            colIndex,
            store,
            view
          ) {
            var newvalue;
            newvalue =
              "<span style='color:blue; font-weight:bold' >" +
              value +
              '</span>';
            return newvalue;
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'center',
          dataIndex: 'CREATE_GBN',
          text: replaceLocale('생성구분'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          renderer: function (
            value,
            metaData,
            record,
            rowIndex,
            colIndex,
            store,
            view
          ) {
            var newvalue;
            var Create_Gbn;

            Create_Gbn = record.getData().CREATE_GBN;

            if (Create_Gbn == 'X') {
              newvalue = "<span style='color:red;' >" + value + '</span>';
            } else {
              newvalue = "<span style='color:blue;' >" + value + '</span>';
            }
            return newvalue;
          },
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          align: 'center',
          dataIndex: 'RETIRE_FLAG',
          text: replaceLocale('퇴직여부'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          renderer: function (
            value,
            metaData,
            record,
            rowIndex,
            colIndex,
            store,
            view
          ) {
            var newvalue;
            var Retire_Flag;

            Retire_Flag = record.getData().RETIRE_FLAG;

            if (Retire_Flag == '퇴직') {
              newvalue = "<span style='color:red;' >" + value + '</span>';
            } else {
              newvalue = "<span style='color:black;' >" + value + '</span>';
            }
            return newvalue;
          },
        },
      ]
    }
  ]

});
