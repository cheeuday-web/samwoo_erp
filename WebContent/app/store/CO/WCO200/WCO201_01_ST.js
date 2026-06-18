Ext.define('iPlusERP.store.CO.WCO200.WCO201_01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO201_01',
	
	stores: {

        // 첨부파일
        gridStore_01: { 
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_04_IUD2',
					read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_04_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_04_IUD2',
					destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_04_IUD2'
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
        },
		gridStore_03: {  	// 파트너 담당자
			fields: [
				{name: 'USE_YN', type: 'bool'},
				{name: 'MAIN_USE_YN', type: 'bool'},
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_03_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_03_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_03_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_03_IUD',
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
		},	
		cboStore_V043: {  	// 운송조건
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V043'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }, 
        cboStore_V042: {  	// 수금조건
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V042'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }, 
        cboStore_V001: {  	// 지역담당자
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V001'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }, 
        cboStore_V003: {  	// 부품할인등급
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V003'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }, 
        cboStore_V079: {  	// RMA할인등급
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V079'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }, 
        cboStore_V005: {  	// 수리센터
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V005'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }, 
        cboStore_V020: {  	// 택배요금
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V020'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }, 
		cboStore_C001: {  	// 결재상태
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'C001'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
	    },
	    cboStore_V040: {  	// 운송수단1
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V040'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }, 
        cboStore_V041: {  	// 운송수단2
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V041'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }, 
        cboStore_V004: {  	// 악세사리할인등급
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V004'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }, 
        cboStore_V018: {  	// 접수구분
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V018'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        },
        cboStore_V031: {  	// 결제여부
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'V031'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        },
        cboStore_C001: {  	// 국가
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'C001'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        },
        cboStore_KR: {  	// 지역        	
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
               extraParams: {
            	  SYS_ID: window.localStorage.getItem('sysId'),
                  LANG_CD: window.localStorage.getItem('lang'),
                  CODE_ID1 : 'KR'
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        },
        cboStore_SuriCustomer: {  	// 수리업체        	
            autoLoad: true,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/CO/WCO600/jvWCO601_01_LIST',
               extraParams: {
            	   SYS_ID: window.localStorage.getItem('sysId'),
                  COMP_CD : '',
                  LANG_CD: window.localStorage.getItem('lang')
               },
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        },

        store_Price: {
            autoLoad: false,
            proxy: {
               type: 'ajax',
               url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_01_GET_PRICE',
               reader: {
                  type: 'json',
                  rootProperty: 'data'
               }
            }
        }
    }
})