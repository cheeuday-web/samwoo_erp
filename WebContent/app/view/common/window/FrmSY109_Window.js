Ext.define('iPlusERP.view.common.window.FrmSY109_Window', {
  extend: 'Ext.window.Window',
  xtype: 'FrmSY109_Window',
  title: replaceLocale('파일열람 이력'),

  width: '25%',
  height: 500,

  viewModel: {
    type: 'FrmSY109_Window',
  },

  bodyPadding: 5,

  layout: 'fit',

  items: [
    {
      xtype: 'grid',
      flex: 1,
      bind: {
        store: '{gridStoreOpenUser}',
      },
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          text: '부서',
          flex: 1,
          align: 'center',
          dataIndex: 'DEPARTMENT_NAME',
        },
        {
          text: '직위',
          flex: 1,
          align: 'center',
          dataIndex: 'JIKWI_NAME',
        },
        {
          text: '성명',
          flex: 1,
          align: 'center',
          dataIndex: 'BASE_NAME',
        },
        {
          xtype: 'datecolumn',
          text: '열람일시',
          width: 130,
          format: 'Y/m/d H:i',
          dataIndex: 'VIEW_TIME',
        },
      ],
    },
  ],

  onView: function (url, params) {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreOpenUser');
    store.load({
      url: Ext.manifest.api_url + url,
      params: params,
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },
});
