/***************************************************************************
 * 프로그램명 : 기준정보>시스템관리>사용자등록 
 * 파  일  명 : FrmST109_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.11.21
 * 수정이력 
 *    1. 2018.11.21
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 사용자를 등혹하는 Store
 ***************************************************************************/
Ext.define('iPlusERP.store.CO.WCO300.FrmST109_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmST109_ST',
	
	stores: {
        store_01: {
        	fields: [
        		{name: 'USERMAN', type: 'bool'}
        	],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST109_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST109_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST109_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST109_01_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				}
			}
        }
    }
})