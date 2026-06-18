Ext.define('iPlusERP.store.GW.WGW200.FrmBP118_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmBP118_ST',
	
	stores: {
        // 메인 조회
		store_01: {
        	autoLoad: false,
    		remoteSort: true,
    		groupField: ['COL_NAME'],
    		fields: [
    			{
    				name: 'CREATE_DATE', 
    				type: 'date',
					convert:function(value, records){   
						if (value) {
							return new Date(value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8));
						}
					}
    			},
    			{
    				name: 'RE_CREATE_DATE', 
    				type: 'date',
					convert:function(value, records){   
						if (value) {
							return new Date(value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8));
						}
					}
    			},
    			{
    				name: 'REG_DATE', 
    				type: 'date',
					convert:function(value, records){   
						if (value) {
							return new Date(value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8));
						}
					}
    			}
    		],
            proxy: {
            	type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704T_IUD',
					read: Ext.manifest.api_url + '/com/GroupWare/W0017/jvFrmBP118_01_LIST',
					update: Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704T_IUD',
					destroy: Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704T_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					//그리드 row의 모든값 전송
					writeAllFields: true,
					//필수속성값
					encode : true,
					//server (request param id)
					rootProperty: 'data'
				}
            }
        },
		// 분류명 콤보박스 세팅
		GetDocuStdCboSet: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetDocuStdCboSet2',
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					//그리드 row의 모든값 전송
					writeAllFields: true,
					//필수속성값
					encode : true,
					//server (request param id)
					rootProperty: 'data'
				}
            }
        },
        // 버튼 권환설정
        Lfn_Get_DocuStdCtrl: {
        	autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Lfn_Get_DocuStdCtrl2',
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					//그리드 row의 모든값 전송
					writeAllFields: true,
					//필수속성값
					encode : true,
					//server (request param id)
					rootProperty: 'data'
				}
            }
        },
        // 조회구분
        cboStore_STATUS_GBN1: {
			data: [
				{ STATUS_GBN: '0', STATUS_GBN_NAME: '전체조회' },
				{ STATUS_GBN: '1', STATUS_GBN_NAME: '신규만 조회' }
			]
        }
    }
})