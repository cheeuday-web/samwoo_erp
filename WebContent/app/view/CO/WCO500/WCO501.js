Ext.define('iPlusERP.view.MA.WMA600.WCO501', {
  extend: 'Ext.Panel',
  xtype: 'WCO501',
  title: '구매그룹 담당자 관리',

  controller: 'WCO501',

  viewModel: {
    type: 'WCO501',
    data: {
      MODULE_ID: 'A0000',
      FORM_ID: 'WCO501',
    },
  },

  layout: {
    type: 'vbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'toolbar',
      docked: 'top',
      listeners: {
        boxready: 'onBoxReady_ToolBar',
      },
      items: [
        {
          xtype: 'depthComponent',
        },
        '->',
        {
          xtype: 'button',
          itemId: 'onAdd',
          text: replaceLocale('추가'),
          iconCls: 'x-fas fa-plus',
          ui: 'default-small',
          margin: '0 5 0 0',
          listeners: {
            click: 'onAdd',
          },
          hidden: true,
        },
        {
          xtype: 'button',
          itemId: 'onView',
          text: replaceLocale('조회'),
          iconCls: 'x-fas fa-search',
          ui: 'default-small',
          margin: '0 5 0 0',
          listeners: {
            click: 'onView',
          },
          hidden: true,
        },
        {
          xtype: 'button',
          itemId: 'onReg',
          text: replaceLocale('저장'),
          iconCls: 'x-fas fa-save',
          ui: 'default-small',
          margin: '0 5 0 0',
          listeners: {
            click: 'onReg',
          },
          hidden: true,
        },
        {
          xtype: 'closeButton',
        },
      ],
    },
  ],

  items: [
    {
      xtype: 'grid',
      itemId: 'grid_PuUser',
      bind: {
        store: '{gridStore_PuUser}',
      },
      flex: 1,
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
                  xtype: 'combo',
                  itemId: 'cboComPany',
                  fieldLabel: replaceLocale('Company'),
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{cboStore_Company}',
                  },
                  inputType: 'search',
                  editable: false,
                  value: 'C100',
                  listeners: {
                    select: 'onView',
                  },
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              items: [
                {
                  xtype: 'combo',
                  itemId: 'cboPuType',
                  fieldLabel: replaceLocale('구매그룹유형'),
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{cboStore_PuType}',
                  },
                  inputType: 'search',
                  editable: false,
                  value: '001',
                  listeners: {
                    select: 'onView',
                  },
                },
              ],
            },
          ],
        },
      ],
      columns: [
        {
          xtype: 'checkcolumn',
          text: replaceLocale('삭제'),
          dataIndex: 'DELETE',
          listeners: {
            checkchange: function (checkcolumn, rowIndex, checked, eOpts) {
              const grid = checkcolumn.up('grid');
              const store = grid.getStore();
              const record = store.getAt(rowIndex);

              if (!record.data.STS) {
                record.set('SYS_ID', gSysId);
                record.set('COMP_CD', gCompCd);
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', record.data.DELETE ? 'D' : 'IU');
                store.remove(record);
              }
            },
          },
        },
        {
          text: replaceLocale('구매그룹유형'),
          align: 'center',
          dataIndex: 'PURC_GRP_TYP_NM',
        },
        {
          text: replaceLocale('구매그룹코드'),
          align: 'center',
          dataIndex: 'PURC_GRP_CD',
        },
        {
          xtype: 'actioncolumn',
          width: 35,
          items: [
            {
              iconCls: 'x-fas fa-search',
              handler: 'onSelectPurcGrp',
            },
          ],
        },
        {
          text: replaceLocale('구매그룹명'),
          dataIndex: 'PURC_GRP_NM',
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('사용여부'),
          width: 75,
          dataIndex: 'USE_YN',
        },
        {
          text: replaceLocale('Company'),
          dataIndex: 'COMP_NM',
          align: 'center',
        },
        {
          text: replaceLocale('구매그룹담당자ID'),
          align: 'center',
          width: 140,
          dataIndex: 'USR_ID',
        },
        {
          xtype: 'actioncolumn',
          width: 35,
          items: [
            {
              iconCls: 'x-fas fa-search',
              handler: 'onSelectUser',
            },
          ],
        },
        {
          text: replaceLocale('구매그룹담당자명'),
          align: 'center',
          width: 140,
          dataIndex: 'USR_NM',
        },
      ],
    },
  ],
});
