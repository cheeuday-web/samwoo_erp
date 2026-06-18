Ext.define('iPlusERP.store.HR.WHR300.WHR314_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR314_VM',
	
	stores: {
		store_01: {
			fields: [
				{name: 'SELECT_FLAG', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				timeout: 300000,
				api: {
					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_01_IUD',
					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_01_IUD',
					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_01_LIST'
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
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
        // 지각처리방법 / 조퇴외출처리방법 조회
		store_03: {

			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_03_LIST'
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
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
		store_02: {

			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_02_IUD',
					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_02_IUD',
					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_02_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_02_LIST'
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
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
        
        //출근
        cboStore_Chul01: {
        	autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',

				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '256'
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
        
        //기본출근
        cboStore_Chul02: {
        	autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',

				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '256'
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
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data',
                },
            },
        },  
        
        //휴무구분
        cboStore_HDGbn: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',

				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '255'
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
        
        //휴무구분
        cboStore_Chul: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',

				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '256'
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
        
        //출근구분_그리드
        cboStore_CHUL_GBN1: {
        	autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',

                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '256',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data',
                },
            },
        },
        
      //일근태등록 등록여부 확인
        store_TIN313: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_02_LIST'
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
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
        
        //SECOM자료 조회-유은조
        store_SecomData:{
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_03_LIST'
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
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
        
        store_KtJ: {

			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
//					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_04_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
        
        store_KtY: {

			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
//					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_04_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
        
        store_KtY2: {

			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
//					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_04_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
        
        store_KtJH: {

			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
//					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_02_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
        
        store_KtYH: {

			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
//					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_02_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
        
        store_KtYH2: {

			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
//					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR312_02_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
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
        
        store_FinishDay: {
        	autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/HR/WHR400/jvWHR441_01_LIST',

                extraParams: {
                	FACTORY_CODE: '000001'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data',
                },
            },
        }
	}
});