Ext.define('iPlusERP.store.common.window.BulkInputPopupModel', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.bulkinputpopup',

  data: {
    checkedCount: 0,
    hasCheckedRecords: false,
    selectionInfoText: '<b>체크된 행: 0개</b>',
  },
});
