/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > 수주진척현황
 * 파  일  명 : WSA321_ST
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.03
 * 수정이력 
 *    1. 2019.04.03
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 수주진척현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA320.WSA321_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA321_ST',
	stores: {
		store_01: {
			fields: [
				{
					name: 'ORDER_UNIT_QTY', type: 'number',
					convert: function (v, record) { // 그리드에 표시 안하게 할 경우 convert 사용함
						return (v != null && v != 0 ? parseFloat(v) : 0); // db타입이 float일경우
					}
				}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					//					create: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA321_01_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA321_01_LIST'
					//					update: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA321_01_IUD',
					//					destroy: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA321_01_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
					rootProperty: 'data'
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function (proxy, response, operation) {
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title: '에러',
							msg: obj.message,
							icon: Ext.MessageBox.ERROR,
							buttons: Ext.Msg.OK
						});
					}
				}
			}
		},
		storeCombo_01: {	// 사업장 콤보
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_COMBO'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
					totalProperty: 'totalCount',

				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function (proxy, response, operation) {
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title: '에러',
							msg: obj.message,
							icon: Ext.MessageBox.ERROR,
							buttons: Ext.Msg.OK
						});
					}
				}
			}
		},
		gridStore_Work: { // 공정절차 스토어
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					//					create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_03_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA321_02_LIST'
					//					update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_03_IUD',
					//					destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_03_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
					rootProperty: 'data'
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function (proxy, response, operation) {
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title: '에러',
							msg: obj.message,
							icon: Ext.MessageBox.ERROR,
							buttons: Ext.Msg.OK
						});
					}
				}
			}
		}
	}
});