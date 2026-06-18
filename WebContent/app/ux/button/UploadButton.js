Ext.define('iPlusERP.ux.button.UploadButton', {
  extend: 'Ext.button.Button',
  alias: 'widget.uploadButton',
  ui: 'default-small',

  initComponent: function () {
    var me = this;

    me.callParent(arguments);
  },

  listeners: {
    click: function (btn) {
      const panel = btn.up('panel');

      const filefield = panel.down('filefield');
      // multiple 속성 확인 및 설정
      if (filefield.fileInputEl && filefield.fileInputEl.dom) {
        filefield.fileInputEl.dom.setAttribute('multiple', 'multiple');
        filefield.fileInputEl.set({ multiple: 'multiple' });
      }
      filefield.el.query('input[type=file]')[0].click();
    },
  },
});
