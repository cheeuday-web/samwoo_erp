Ext.define('iPlusERP.view.main.Main', {
	extend: 'Ext.container.Viewport',
	xtype: 'MainView',
	id: 'MainView',
	layout: 'border',
	items: [
		{
			xtype: 'Tree2',
			region: 'west',
			expandToolText: replaceLocale('열기'),
			collapseTooltext: replaceLocale('닫기'),
			collapsible: true,
			border: false,
			scrollable: true
		},
		{
			xtype: 'ContentPanel',
			region: 'center'
		},
		{
			xtype: 'EastPanel',
			region: 'east',
			width: 500,
			expandToolText: replaceLocale('열기'),
			collapseTooltext: replaceLocale('닫기'),
			// collapsible: true,
			border: false,
			scrollable: true
		}
	]
});
