/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 수금등록
 * 파  일  명 : WSA532
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 수금등록 WSA532
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA530.WSA532_Customer', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA532_Customer',	
	
	  stores: {
		    gridStore_Customer: {
		      autoLoad: false,
		      fields: [{ name: 'SELECT', type: 'bool' }],
		      proxy: {
		        type: 'ajax',
		        url: Ext.manifest.api_url + '/com/SA/WSA530/jvWSA532_CustomerLIST',
		        reader: {
		          type: 'json',
		          rootProperty: 'data',
		        },
		      },
		    },

		    gridStoreSelect: {
		      autoLoad: false,
		      fields: [{ name: 'SELECT', type: 'bool' }],
		      fields: [
		        { name: 'DELETE', type: 'bool' },
		        { name: 'LEAD_TIME', type: 'number' },
		        { name: 'BOM_FLAG', type: 'bool' },
		        { name: 'INSPECTFLAG', type: 'bool' },
		        { name: 'LOT_FLAG', type: 'bool' },
		      ],
		    },
		  },
});