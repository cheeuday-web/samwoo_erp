/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>연차현황
 * 파  일  명 : WHR329_VW
 * 작  성  자 : 안재홍
 * 작  성  일 : 2020.03.13
 * 수정이력 
 *    1. 2020.03.13
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 연차현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.HR300.WHR329_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WHR329_VW',
  requires: [
    'iPlusERP.controller.HR.WHR300.WHR329_CT',
    'iPlusERP.store.HR.WHR300.WHR329_ST',
  ],
  controller: 'WHR329_CT',

  viewModel: {
    type: 'WHR329_ST',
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
                  itemId: 'WHR329_VW_cboFactory',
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
                  itemId: 'WHR329_VW_cboJiGroup',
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
                  id: 'WHR329_VW_tfTotalSearch',
                  itemId: 'WHR329_VW_tfTotalSearch',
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
              layout: 'hbox',
              defaults: {
                flex: 1,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'datefield',
                  itemId: 'WHR329_VW_ST_DATE',
                  fieldLabel: replaceLocale('기준일'),
                  format: 'Y-m-d',
                  enableKeyEvents: true,
                  editable: true,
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
                  itemId: 'WHR329_VW_cboPayType',
                  fieldLabel: replaceLocale('급여형태'),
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
                  xtype: 'combobox',
                  itemId: 'cboRetire',
                  fieldLabel: replaceLocale('퇴직여부'),
                  queryMode: 'local',
                  displayField: 'NAME',
                  valueField: 'CODE',
                  bind: {
                    store: '{cboStore_Retire}',
                  },
                  editable: false,
                  enableKeyEvents: true,
                  value: '0',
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
                  itemId: 'WHR329_VW_cboWG',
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
                  xtype: 'checkboxfield',
                  itemId: 'WHR329_VW_EXP_FLAG',
                  value: false,
                  boxLabel: replaceLocale('연차 만기 도래자 조회(한달 이하)'),
                  checked: true,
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
      itemId: 'WHR329_VW_grid_01',
      reference: 'grid_01',
      title: '연차현황',
      margin: '0 5 10 5',
      scrollable: true,
      bind: {
        store: '{store_01}'
      },
      selModel: 'cellmodel',
      columnLines: true,
      plugins: [
        {
          ptype: 'gridexporter',
        },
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
          xtype: 'gridcolumn',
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
          align: 'center',
          dataIndex: 'APPLY_DATE',
          text: replaceLocale('연차적용기간'),
          width: 200,
          menuDisabled: true,
          sortable: false,
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'KS_YEAR',
          text: replaceLocale('근속년수'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          format: '00',
          // exportStyle: {
          //   alignment: { horizontal: 'right' }
          // },
        },

        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'FROM_RESTYEAR',
          text: replaceLocale('전년도<br>이월연차'),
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
            if (Number(value) == 0 || value == null) {
              return '';
            } else {
              return value;
            }
          },
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'T_PAYYEAR1',
          text: replaceLocale('기본연차'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          format: '00',
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'T_PAYYEAR2',
          text: replaceLocale('근속연차'),
          width: 80,
          menuDisabled: true,
          sortable: false,
          format: '00',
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
          align: 'end',
          dataIndex: 'T_PAYYEAR',
          text: replaceLocale('총사용<br>가능연차'),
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
              "<span style='color:black; font-weight:bold' >" +
              value +
              '</span>';
            return newvalue;
          },
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'USED_PAYYEAR',
          text: replaceLocale('사용한연차'),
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
              "<span style='color:red; font-weight:bold' >" +
              value +
              '</span>';
            return newvalue;
          },
        },
        {
          xtype: 'gridcolumn',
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
        }
      ]
    }
  ]
});
