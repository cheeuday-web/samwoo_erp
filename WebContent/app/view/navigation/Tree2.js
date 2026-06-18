Ext.define('iPlusERP.view.navigation.Tree2', {
  extend: 'Ext.panel.Panel',
  xtype: 'Tree2',
  width: 250,
  ui: 'panelCls_02',
  title:
    '<center><img src="resources/images/' +
    gCompanyImage +
    '" width="100" height="24" onclick="moveMain()"></img></center>',
  layout: {
    type: 'border',
    align: 'stretch',
  },
  items: [
    {
      xtype: 'Tree',
      region: 'center',
      flex: 1,
    },
    {
      xtype: 'Tree3',
      title: 'ERP SYSTEM',
      region: 'north',
      ui: 'panelCls_11',
      expandToolText: replaceLocale('열기'),
      collapseTooltext: replaceLocale('닫기'),
      collapsible: true,
      collapsed: false,
      // titleCollapse: true
    },
  ],
});
