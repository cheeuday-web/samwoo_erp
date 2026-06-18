Ext.define('iPlusERP.store.WEIS510.LotTraceStore', {
  extend: 'Ext.data.TreeStore',
  alias: 'store.lottracestore',

  model: 'iPlusERP.model.WEIS510.LotTraceModel',

  root: {
    text: 'LOT 추적 (투입자재 기준)',
    expanded: true,
    children: [],
    loaded: true,
  },
});
