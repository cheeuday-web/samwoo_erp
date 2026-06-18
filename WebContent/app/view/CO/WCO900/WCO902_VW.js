Ext.define('iPlusERP.view.CO.WCO900.WCO902_VW', {
	extend : 'Ext.panel.Panel',
	xtype : 'WCO902_VW',
	dockedItems : [ {
//		xtype : 'commonToolbar4',
		baseParams : {
			MODULE_ID : 'G0000', // 프로그램 모듈 최상부모코드
			FORM_ID : 'WCO902_VW' // 프로그램 화면명
		}
	} ],
	items : [
		{
			xtype: 'component',
			width: 1600,
			height: 900,
	        html : '<iframe src="resources/images/WCO902_PDF.pdf" width="100%" height="100%"></iframe>',
		}
		
	]
});