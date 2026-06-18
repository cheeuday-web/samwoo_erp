Ext.define('iPlusERP.ux.component.DepthComponent', {
  extend: 'Ext.Component',
  alias: 'widget.depthComponent',

  listeners: {
    render: function (cp) {
      if (cp.up('panel').showWindowFlag) {
        return;
      }

      if (!cp.up('panel').FORM_ID) {
        return;
      }

      let html =
        '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i>';

      const store = Ext.create('Ext.data.Store', {
        autoLoad: false,
        proxy: {
          type: 'ajax',
          url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetDepth',
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
        },
      });

      store.load({
        params: {
          MOCODE: cp.up('panel').MOCODE,
          MYCODE: cp.up('panel').MYCODE,
          FORMNAME: cp.up('panel').FORM_ID,
          LANG_CD: window.localStorage.getItem('lang'),
        },
        callback: function (records, op, success) {
          if (success) {
            for (var i in records) {
              if (i < 2) {
                html += '<li>' + replaceLocale(records[i].data.PNAME) + '</li>';
              } else {
                html += '<li>' + records[i].data.PNAME + '</li>';
              }
            }
            html += '</ul>';

            cp.setHtml(html);
          }
        },
      });
    },
  },
});
