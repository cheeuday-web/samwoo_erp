/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 기타 노무비 항목 등록
 * 파  일  명 : WPR115Controller
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 기타 노무비 항목 등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR110.WPR115Controller', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WPR115',

    rSelect: 0,

    init: function () {
        this.control(
            {
                'WPR115': {

                },
                'WPR115 button': {
                    click: this.onBtnClick				//클릭이벤트
                }
            }
        );

//        onSetCommonCombo(this, 'storeCombo_01', '131'); //사업장 콤보
        this.onSet_Factory();							//콤보 함수
        this.onView();									//조회 함수
    },

    onSet_Factory: function () {
    	var me = this;
		var store = this.getViewModel().getStore('storeCombo_01');
		store.load({
			params: {
				SYS_ID: window.localStorage.getItem('sysId'),
				LANG_CD: window.localStorage.getItem('lang'),
				CODE_ID1: '131'
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().down('#FACTORY').setStore(store);
					me.getView().down('#FACTORY').setValue(store.getAt(0));
				}
			}
		});
    },
    onView: function () {										// 조회 함수
        var me = this;

        var store = me.getViewModel().getStore('store_01'); 	// controller에 getViewModel store_01 를 얻는다.
        store.load({											// store 있는 data load
            params: {
                FACTORY_CODE: gFactoryCode						// FACTORY_CODE 파라미터를 보낸다.
            },
            callback: function (records, op, success) {			// 함수 성공 후 실행
                if (success) {									// 성공하면 return 한다.
                    return;
                }
            }
        });
    },

    onBtnAdd: function (btn) {
        var me = this;

        var grid = me.getView().down('#grid_01');
        var store = me.getViewModel().getStore('store_01');
        
//        var grid = btn.up('grid');								//grid component 를 찾음
//        var store = grid.getStore();							//grid store를 get

        var record = {
            FACTORY_CODE: gFactoryCode,							//FACTORY_CODE에 gFactoryCode 추가
            COL_CODE: '',										//QC_NAME ''추가
            DELETE_FLAG: '0',										//QC_CODE ''추가
            VIEW_SEQ: '0',										//QC_CODE ''추가
            MAN_RATE: 0,										//QC_CODE ''추가
            PLANT_CODE: '',										//QC_CODE ''추가
            OPMAN_CODE: gUserId,								//OPMAN_CODE gUserId 추가
            IUD: 'IU'											//IUD IU 추가
        };

        store.add(record);										 //store에 record 변수 추가

        //		onCellEditFocus2(store.getCount()-1, 1, grid);
    },

    onBtnDelete: function (btn) {
        var me = this;

        var grid = btn.up('grid');
        var sm = grid.getSelectionModel().getSelection()[0];			//grid record 선택
        var store = grid.getStore();

        if (sm) {														//grid record 선태되어진다면
            Ext.MessageBox.show({										//MessageBox Show 
                title: '알림',
                msg: '정말로 삭제하시겠습니까?',
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.WARNING,
                buttonText: {
                    yes: '예(Y)',
                    no: '아니요(N)'
                },
                fn: function (btn) {										//버튼 함수
                    if (btn == 'yes') {									//btn == yes 클릭하면
                        sm.set('OPMAN_CODE', gUserId);					//선택되어진 record에 OPMAN_CODE를 gUserId 로 set
                        sm.set('IUD', 'D');								//선택되어진 IUD에 OPMAN_CODE를 D로 set
                        //						store.remove(sm);

                        store.sync({									//store 서버로 전송되면
                            success: function () {						//성공하면 showToast 화면 출력
                                showToast('알림', '삭제 하였습니다.');
                            },
                            callback: function () {						//함수 실행후 store 새로고침
                                store.reload();
                            }
                        });
                    }
                }
            });
        } else {
            Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');			//record 선택되어지지 않을때 Msg 출력
            return;
        }
    },

    onReg: function () {
        var me = this;

        var grid = me.getView().down('#grid_01');
        var store = grid.getStore();

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인 

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {   	//record 수정되고 삭제되었을때
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');						//Msg 화면 출력
            return;
        }


        for (var i = 0; i < store.getCount(); i++) {							//0부터 스토어 갯수만큼 1씩 증가하면서 실행
            var rec = store.getAt(i);										//store 인덱스가 i번째

           // if (rec.dirty) {
				rec.set('VIEW_SEQ', i);
                rec.set('OPMAN_CODE', gUserId);
                rec.set('IUD', 'IU');
            //}
        }

        store.sync({
            success: function () {
                showToast('알림', '저장 하였습니다.');
            },
            callback: function () {
                store.reload();
            }
        });
    },

    onBtnClick: function (btn) {
        var me = this;

        switch (btn.itemId) {			//버튼 itemId가 onBtnAdd 일때 onBtnAdd 함수 실행 
            case 'onBtnAdd': {
                me.onBtnAdd(btn);
                break;
            }
            case 'onBtnDelete': {
                me.onBtnDelete(btn);
                break;
            }
        }
    },
    onRenderer_combo_Plant: function (value, meta, record) {
        var me = this;

        var store = this.getViewModel().getStore('storeCombo_Plant');
        if (value) {
            var rec = store.findRecord('CODE_ID', value);
            if (rec) {
                return rec.get('CODE_NAME');                
            }
        }
    },

});
