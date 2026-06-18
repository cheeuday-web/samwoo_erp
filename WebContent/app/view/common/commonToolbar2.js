Ext.define('iPlusERP.view.common.commonToolbar2', {
  extend: 'Ext.toolbar.Toolbar',
  xtype: 'commonToolbar2',

  items: [
    {
      xtype: 'depthComponent',
      itemId: 'cp_Depth',
    },
    '->',
    {
      xtype: 'button',
      itemId: 'onNew',
      text: replaceLocale('신규'),
      iconCls: 'far fa-plus-square',
      margin: '0 5 0 0',
      ui: 'default-small',
      listeners: {
        click: 'onNew',
      },
      hidden: true,
    },
    {
      xtype: 'button',
      itemId: 'onView',
      text: replaceLocale('조회'),
      iconCls: 'fas fa-search',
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
      iconCls: 'far fa-save',
      margin: '0 5 0 0',
      ui: 'default-small',
      listeners: {
        click: 'onReg',
      },
      hidden: true,
    },
    {
      xtype: 'button',
      itemId: 'onDelete',
      text: replaceLocale('삭제'),
      iconCls: 'far fa-trash-alt',
      margin: '0 5 0 0',
      ui: 'default-small',
      listeners: {
        click: 'onDelete',
      },
      hidden: true,
    },
    {
      xtype: 'button',
      text: replaceLocale('인쇄'),
      iconCls: 'fas fa-print',
      ui: 'default-small',
      margin: '0 5 0 0',
      itemId: 'onPrint',
      hidden: true,
      listeners: {
        click: 'onPrint',
      },
    },
    {
      xtype: 'button',
      text: replaceLocale('엑셀'),
      iconCls: 'fas fa-file-excel',
      ui: 'default-small',
      margin: '0 5 0 0',
      itemId: 'onExcel',
      hidden: true,
      listeners: {
        click: 'onExcel',
      },
    },
    {
      xtype: 'closeButton',
    },
  ],

  listeners: {
    render: function (toolbar) {
      // if (toolbar.up('panel').showWindowFlag) {
      // 	toolbar.setHidden(true);
      // 	return;
      // }

      var store = Ext.create('Ext.data.Store', {
        proxy: {
          type: 'ajax',
          url:
            Ext.manifest.api_url +
            '/com/common/jvStoreFunction_Get_CommonToolbar_Auth',
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
        },
      });

      store.load({
        params: {
          USERID: gUserId,
          MOCODE: toolbar.up('panel').MOCODE,
          MYCODE: toolbar.up('panel').MYCODE,
          FORM_ID: toolbar.up('panel').FORM_ID,
        },
        callback: function (records, op, success) {
          if (success) {
            if (records.length == 0) {
              return;
            }

            if (toolbar.items && toolbar.items.length > 0) {
              // 신규 관련 버튼 권한을 부여
              if (
                records[0].get('DEFAULT_CHECK01_FLAG') == '1' &&
                records[0].get('DEFAULT_CHECK01') == '1'
              ) {
                toolbar.down('#onNew').setHidden(false);
              }

              // 조회 관련 버튼 권한을 부여
              if (
                records[0].get('DEFAULT_CHECK02_FLAG') == '1' &&
                records[0].get('DEFAULT_CHECK02') == '1'
              ) {
                toolbar.down('#onView').setHidden(false);
              }

              // 저장 관련 버튼 권한을 부여
              if (
                records[0].get('DEFAULT_CHECK03_FLAG') == '1' &&
                records[0].get('DEFAULT_CHECK03') == '1'
              ) {
                toolbar.down('#onReg').setHidden(false);
              }

              // 삭제 관련 버튼 권한을 부여
              if (
                records[0].get('DEFAULT_CHECK04_FLAG') == '1' &&
                records[0].get('DEFAULT_CHECK04') == '1'
              ) {
                toolbar.down('#onDelete').setHidden(false);
              }

              // 인쇄 관련 버튼 권한을 부여
              if (
                records[0].get('DEFAULT_CHECK05_FLAG') == '1' &&
                records[0].get('DEFAULT_CHECK05') == '1'
              ) {
                toolbar.down('#onPrint').setHidden(false);
              }

              // 엑셀 관련 버튼 권한을 부여
              if (
                records[0].get('DEFAULT_CHECK06_FLAG') == '1' &&
                records[0].get('DEFAULT_CHECK06') == '1'
              ) {
                toolbar.down('#onExcel').setHidden(false);
              }
            }
          }
        },
      });
    },
  },
});
