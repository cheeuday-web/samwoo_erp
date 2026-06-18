Ext.define('iPlusERP.view.Login.LoginView', {
  extend: 'Ext.container.Viewport',
  xtype: 'LoginView',
  id: 'LoginView',
  layout: 'fit',
  initComponent: function () {
    var me = this;

    Ext.apply(this, {
      items: [
        {
          flex: 1,
          bodyStyle: 'background-color:#efefef;',
          loader: {
            url: 'resources/html/index.html?ver=1.1',
            autoLoad: true,
            enabled: true,
            disableCaching: false,
            callback: function (records, operation, success) {
              if (success) {
                var sUserID = window.localStorage.getItem('sUserID');
                var sUserPW = window.localStorage.getItem('sUserPW');

                if (sUserID != '' && sUserID != null) {
                  document.getElementById('userID').value = sUserID;
                  //									document.getElementById('userPW').value = 'f1soft';

                  document.getElementById('userPW').focus();
                  document.getElementById('login_save').checked = true;
                } else {
                  document.getElementById('userID').focus();
                  //this.getLocalSave().setValue(0);
                }
              } else {
                // console.log('error');
              }
            },
          },
        },
      ],
    });

    this.callParent();
  },
});
