Ext.define('iPlusERP.store.HR.WHR300.WHR327_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WHR327_ST',

  stores: {
    store_01: {
      fields: [
        { name: 'SELECT_FLAG', type: 'bool' },
        { name: 'T_PAYYEAR1', type: 'number' },
        { name: 'T_PAYYEAR2', type: 'number' },
        { name: 'T_PAYYEAR', type: 'float' },
        { name: 'USED_PAYYEAR', type: 'float' },
        { name: 'FROM_RESTYEAR', type: 'float' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR327_01_IUD',
          update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR327_01_IUD',
          destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR327_01_IUD',
          read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR327_01_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          //그리드 row의 모든값 전송
          writeAllFields: true,
          //필수속성값
          encode: true,
          //server (request param id)
          rootProperty: 'data',
        },
        //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: '에러',
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    },
    //회사명
    cboStore_Factory: {
    	autoLoad: true,
		proxy: {
			type: 'ajax',
			url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',

			extraParams: {
				SYS_ID: window.localStorage.getItem('sysId'),
				LANG_CD: window.localStorage.getItem('lang'),
				CODE_ID1: '131'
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
			}
		}
    },
    
    //급여형태 설정
    cboStore_PayType: {
    	autoLoad: true,
		proxy: {
			type: 'ajax',
			url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN518',

			extraParams: {
				FACTORY_CODE: '000001'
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
			}
		}
    },
    
    //급여지급군 설정
    cboStore_JiGroup: {
    	autoLoad: true,
		proxy: {
			type: 'ajax',
			url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN519',

			extraParams: {
				FACTORY_CODE: '000001'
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
			}
		}
    },

    //근무조
    cboStore_WorkForce: {
    	autoLoad: true,
		proxy: {
			type: 'ajax',
			url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN310',

			extraParams: {
				FACTORY_CODE: '000001'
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
			}
		}
    },

    cboStore_Retire: {
      data: [
        { CODE: '0', NAME: '전체' },
        { CODE: '1', NAME: '재직' },
        { CODE: '2', NAME: '퇴직' },
      ],
    },
  },
});
