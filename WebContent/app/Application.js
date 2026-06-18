window.localStorage.setItem('sysId', 'TEST');
window.localStorage.setItem('compCd', 'C100');

Ext.state.Manager.setProvider(Ext.create('Ext.state.LocalStorageProvider'));
Ext.define('iPlusERP.Application', {
  extend: 'Ext.app.Application',

  name: 'iPlusERP',

  quickTips: false,
  platformConfig: {
    desktop: {
      quickTips: true,
    },
  },

  onAppUpdate: function () {
    Ext.Msg.confirm(
      window.localStorage.getItem('lang') == 'ko_KR'
        ? '업데이트'
        : 'Application Update',
      window.localStorage.getItem('lang') == 'ko_KR'
        ? '업데이트가 있습니다., 재시작하시겠습니까?'
        : 'This application has an update, reload?',
      function (choice) {
        window.location.reload();
      }
    );
  },
});
