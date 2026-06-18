/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 불량항목등록 
 * 파  일  명 : WPR107Controller.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.09.10
 * 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력
 *    1.
 *       - 수정자   : 
 *       - 수정내역 :

 * 설      명 : 불량항목을 등록하는 Controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR100.WPR107Controller', { //iPlusERP 프로젝트에 WPR107 Controller
    extend: 'Ext.app.ViewController',

    alias: 'controller.WPR107',				// alias WPR107.CT

    rSelect: 0,									// rSelect 전역변수 0
    rSelect02: 0,
    rSelect03: 0,

    init: function () {							// 뷰의 첫 시작 컨트롤
        this.control(
            {
                'WPR107': {
                    show: this.onShow
                },
                'WPR107 combo': {
                    change: this.onChange
                },
                'WPR107 grid': {
                    select: this.onSelect
                },
                'WPR107 button': {
                    click: this.onBtnClick			// WPR107 button click 이벤트 단
                },
                'WPR107 #grid_03': {
                    beforeedit: this.onBeforeEdit
                    //					specialkey: this.onKeyPress
                }
            }
        );
//        onSetCommonCombo(this, 'storeCombo_01', '131'); // 사업장 콤보
//        onSetCommonCombo(this, 'storeCombo_02', '144'); // 입력방법 combo 144번 출력		
        this.onView();									// onView 함수 실행
        this.onSetCombo_Work();							// 공정
//        this.onSetCombo_01(); // 사업장 콤보
        this.onSetCombo_02(); // 입력방법 combo 144번 출력	

    },

    onSetCombo_01: function() {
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
					me.getView().down('#cbo_Plant').setStore(store);
					me.getView().down('#cbo_Plant').setValue(store.getAt(0));

				}
			}
		});
	},
	
    onSetCombo_02: function() {
		var me = this;
		var store = this.getViewModel().getStore('storeCombo_02');
		store.load({
			params: {
				SYS_ID: window.localStorage.getItem('sysId'),
				LANG_CD: window.localStorage.getItem('lang'),
				CODE_ID1: '144'
			},
			callback: function(records, operation, success) {
				if (success) {

				}
			}
		});
	},
	
    onSetCombo_Work: function () {
        var me = this;

        var store = me.getViewModel().getStore('storeCombo_Work');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                USE_FLAG: '',
                GUBUN_CODE: '01',
                MATERIAL_CODE: ''
            },
            callback: function (records, op, success) { 			//콜백 매개변수 제공
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            }
        });
    },

    onShow: function () {
        var me = this;

        me.getView().down('#cbo_Plant').setValue(gFactoryCode); //view 단에 FACTORY itemId를 찾고 
        // gFactoryCode 파라미터값을 세팅
        me.onView();
    },

    onView: function () {
        var me = this;

        var grid = me.getView().down('#grid_01');			// itemId: grid_01 를 찾음 
        var store = me.getViewModel().getStore('store_01');  // ViewModel 에서 store_01를 get한다
        var cboPlant = me.getView().down('#cbo_Plant').getValue();
        var work_code = me.getView().down('#cbo_WorkCenter').getValue();

        store.load({
            params: {
                FACTORY_CODE: cboPlant,
                WORKCENTER_CODE: work_code
            },
            callback: function (records, op, success) {    // 함수가 실행된다음 실행
                if (success) {
                    if (records.length == 0) {				// records 갯수가 0 이면
                        return;								// 함수 종료
                    } else {
                        grid.getSelectionModel().select(me.rSelect);	// grid model 선택 후 첫번째 레코드 선택
                    }
                }
            }
        });
    },

    /*	onView_grid02: function(){
            var me = this;
        	
            var grid = me.getView().down('#grid_02');				// itemId: grid_02 를 찾음 
            var store = me.getViewModel().getStore('store_02');		 // ViewModel 에서 store_02를 get
            var WORK_CODE = me.rRecord.get('WORK_CODE');			//record에 'WORK_CODE'를 get
            var QC_CODE = me.rRecord.get('QC_CODE');
            var cboPlant = me.getView().down('#cbo_Plant').getValue();
        	
            store.load({
                params: {
                    FACTORY_CODE: cboPlant,						// FACTORY_CODE 파라미터는  gFactoryCODE
                    WORK_CODE: WORK_CODE
    //				QC_CODE: QC_CODE
                },
                callback: function(records, op, success) {
                    if (success) {
                        if (records.length == 0) {					// records 갯수가 0 이면 함수종료
                            return;
                        } else {
                            grid.getSelectionModel().select(me.rSelect); // 그렇지 않으면 그리드에 있는 Model을 선택하고 record 첫번째 선택
                        }
                    }
                }
            });
        },*/

    /*	onView_grid03: function(){
            var me = this;
        	
            var grid = me.getView().down('#grid_03');				// itemId: grid_02 를 찾음 
            var store = me.getViewModel().getStore('store_03');		 // ViewModel 에서 store_02를 get한다
            var WORK_CODE = me.rRecord.get('WORK_CODE');
            var QC_SEQ = me.rRecord.get('QC_SEQ');
            var cboPlant = me.getView().down('#cbo_Plant').getValue();
        	
            store.load({
                params: {
                    FACTORY_CODE: cboPlant,						// FACTORY_CODE 파라미터를 보낸다.
                    WORK_CODE: WORK_CODE,							// WORKD_CODE 파라미터를 보낸다.
    //				QC_SEQ: QC_SEQ									// QC_SEQ 파라미터를 보낸다.
                },
                callback: function(records, op, success) {
                    if (success) {
                        if (records.length == 0) {					// records 갯수가 0 이면 함수종료
                            me.onView_grid04();
                            return;
                        } else {
                            grid.getSelectionModel().select(me.rSelect); // 그렇지 않으면 그리드에 있는 Model을 선택하고 record 첫번째 선택
    //						me.onView_grid04();
                        }					
                    }
    //				me.onView_grid04();
                }
            });
        },*/

    onView_grid04: function () {
        var me = this;

        var grid = me.getView().down('#grid_04');				// itemId: grid_04 를 찾음 
        var store = me.getViewModel().getStore('store_04');		 // ViewModel 에서 store_02를 get한다
        var WORK_CODE = me.rRecord.get('WORK_CODE');			// rRecord에 'WORK_CODE' 를 얻음
        var grid03 = me.getView().down('#grid_03');
        var sm = grid03.getSelectionModel().getSelection()[0];
        var QC_SEQ = (sm) ? sm.get('QC_SEQ') : '';					//삼항 연산자 선택되면 QC_SEQ를 얻고 아니면 ''
        var cboPlant = me.getView().down('#cbo_Plant').getValue();

        store.load({
            params: {
                FACTORY_CODE: cboPlant,						// FACTORY_CODE 파라미터를 보낸다.
                WORK_CODE: WORK_CODE,							// WORK_CODE 파라미터를 보낸다.
                QC_SEQ: QC_SEQ
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {					// records 갯수가 0 이면 함수종료
                        return;
                    }
                }
            }
        });
    },

    onBtnNew01: function (btn) {
        var me = this;

        var grid = me.getView().down('#grid_02');	//getView itemId grid_02 를 찾음
        var store = grid.getStore();				//grid_02의 Store를 get

        var record = {
            FACTORY_CODE: gFactoryCode,              // FACTORY_CODE의 레코드는 gFactoryCode 값
            WORK_CODE: me.rRecord.get('WORK_CODE'),	// WORK_CODE의 레코드는 WORK_CODE
            QC_NAME_ORIN: '',							// QC_CODE의 레코드는 ''
            QC_NAME: '',
            OPMAN_CODE: gUserId,					// OPMAN_CODE의 레코드는 gUserId
            IUD: 'IU'								// IUD의 레코드는 IU
        };

        store.add(record);							//store 메소드 add 사용하여 레코드 추가
        onCellEditFocus2(store.getCount() - 1, 'QC_NAME_ORIN', grid);
    },

    onBtnDelete01: function (btn) {
        var me = this;

        var grid = btn.up('grid');								// grid 컴포넌트 찾음
        var sm = grid.getSelectionModel().getSelection()[0];	// grid 선택된 Model 에서 DATA 를 선택한다
        var store = grid.getStore();							// grid에 store get

        if (sm) {											// 그리드에 record 선택되어지면
            Ext.MessageBox.show({							// MessageBox 보여준다
                title: '알림',
                msg: '정말로 삭제하시겠습니까?',
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.WARNING,
                buttonText: {
                    yes: '예(Y)',
                    no: '아니요(N)'
                },
                fn: function (btn) {
                    if (btn == 'yes') {
                        sm.set('OPMAN_CODE', gUserId);				// OPMAN_CODE를 gUserId로 세팅
                        sm.set('IUD', 'D');							// IUD를 D 로 세팅
                        store.remove(sm);							// store에 선택되어진 data 삭제

                        store.sync({								// store 서버 전달
                            success: function () {					// 성공했을때
                                showToast('알림', '삭제 하였습니다.');
                            },
                            callback: function () {					// 성공한 다음에 실행
                                store.reload();
                            }
                        });
                    }
                }
            });
        } else {
            Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');				//grid에 data가 선택되지 않았을 시 메세지 출력
            return;
        }
    },

    onBtnNew02: function (btn) {

        var me = this;

        var grid = me.getView().down('#grid_03');					//getView itemId grid_03을 찾음
        var store = grid.getStore();								//grid에 store를 얻음
        var sm = grid.getSelectionModel().getSelection([0]);
        var record = {
            FACTORY_CODE: gFactoryCode,
            WORK_CODE: me.rRecord.get('WORK_CODE'),
            QC_SEQ: '',
            QC_NAME: '',
            INPUT_TYPE: '',
            ORDERBY_SEQ: '',
            OPMAN_CODE: gUserId,
            IUD: 'IU'
        };

        store.add(record);
        onCellEditFocus2(store.getCount() - 1, 'QC_NAME', grid);
    },

    onBtnDelete02: function (btn) {
        var me = this;

        var grid = btn.up('grid');
        var sm = grid.getSelectionModel().getSelection()[0];
        var store = grid.getStore();

        if (sm) {
            Ext.MessageBox.show({
                title: '알림',
                msg: '정말로 삭제하시겠습니까?',
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.WARNING,
                buttonText: {
                    yes: '예(Y)',
                    no: '아니요(N)'
                },
                fn: function (btn) {
                    if (btn == 'yes') {
                        sm.set('OPMAN_CODE', gUserId);
                        sm.set('IUD', 'D');
                        store.remove(sm);

                        store.sync({
                            success: function () {
                                showToast('알림', '삭제 하였습니다.');
                            },
                            callback: function () {
                                store.reload();
                            }
                        });
                    }
                }
            });
        } else {
            Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
            return;
        }
    },

    onBtnNew03: function (btn) {
        var me = this;

        var grid = me.getView().down('#grid_04');
        var store = grid.getStore();

        var record = {
            FACTORY_CODE: gFactoryCode,
            WORK_CODE: me.rRecord.get('WORK_CODE'),
            QC_SEQ: '',
            SELECT_CODE: '',
            SELECT_NAME: '',
            OPMAN_CODE: gUserId,
            IUD: 'IU'
        };

        store.add(record);
        onCellEditFocus2(store.getCount() - 1, 'SELECT_NAME', grid);
    },

    onBtnDelete03: function (btn) {
        var me = this;

        var grid = btn.up('grid');
        var sm = grid.getSelectionModel().getSelection()[0];
        var store = grid.getStore();

        if (sm) {
            Ext.MessageBox.show({
                title: '알림',
                msg: '정말로 삭제하시겠습니까?',
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.WARNING,
                buttonText: {
                    yes: '예(Y)',
                    no: '아니요(N)'
                },
                fn: function (btn) {
                    if (btn == 'yes') {
                        sm.set('OPMAN_CODE', gUserId);
                        sm.set('IUD', 'D');
                        store.remove(sm);

                        store.sync({
                            success: function () {
                                showToast('알림', '삭제 하였습니다.');
                            },
                            callback: function () {
                                store.reload();
                            }
                        });
                    }
                }
            });
        } else {
            Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');				//grid에 data가 선택되지 않았을 시
            return;
        }
    },

    onReg: function () {
        var me = this;

        activeTab = me.getView().down('#tabPanel_01').getActiveTab();		// view에 itemId:''tabPanel_01 인 활성화된 tab

        switch (activeTab.itemId) {
            case 'tab_01': {												// 활성화된 tab itemId tab_01 일때 onReg_Grid01()실행
                me.onReg_Grid01();
                break;
            }
            case 'tab_02': {												//// 활성화된 tab itemId tab_02 일때 onReg_Grid02(),onReg_Grid03()실행
                me.onReg_Grid02();
                //				me.onReg_Grid03();
                break;
            }
        }
    },

    onReg_Grid01: function () {
        var me = this;

        var grid = me.getView().down('#grid_02');
        var store = grid.getStore();

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (!record.get('QC_NAME')) {
                Ext.Msg.alert('알림', '불량항목을 선택하세요.');
                onCellEditFocus2(i, 'QC_NAME', grid);
                return;
            }

            if (!record.get('QC_NAME_ORIN')) {
                onCellEditFocus2(i, 'QC_NAME_ORIN', grid);
                return;
            }

            if (record.dirty) {
                record.set('OPMAN_CODE', gUserId); 	// record에 있는 OPMAN_CODE 를 gUserId로 세팅
                record.set('IUD', 'IU');			// record에 있는 IUD 를 IU로 세팅
            }
        }

        store.sync({
            success: function () {					// 서버에 전달 성공했을씨 showToast 출력
                showToast('알림', '저장하였습니다.');

            },
            callback: function () {
                store.reload();						// 함수 성공후 store 새로고침
            }
        });
    },



    onReg_Grid02: function () {
        var me = this;

        var grid = me.getView().down('#grid_03');
        var store = grid.getStore();

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            me.onReg_Grid03('1');
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (!record.get('QC_NAME')) {
                Ext.Msg.alert('알림', '검사항목을 입력하세요.');
                onCellEditFocus2(i, 'QC_NAME', grid);
                return;
            }

            if (!record.get('INPUT_TYPE')) {
                Ext.Msg.alert('알림', '입력방법을 선택하세요.');
                onCellEditFocus2(i, 'INPUT_TYPE', grid);
                return;
            }

            if (record.dirty) {
                record.set('OPMAN_CODE', gUserId); 	// record에 있는 OPMAN_CODE 를 gUserId로 세팅
                record.set('IUD', 'IU');			// record에 있는 IUD 를 IU로 세팅
            }
        }

        store.sync({
            success: function () {					// 서버에 전달 성공했을씨 showToast 출력
                me.onReg_Grid03('2');
            },
            callback: function () {
                store.reload();						// 함수 성공후 store 새로고침
            }
        });
    },

    onReg_Grid03: function (gubun) {
        var me = this;

        var grid = me.getView().down('#grid_04');
        var store = grid.getStore();
        var grid03 = me.getView().down('#grid_03');
        var sm = grid03.getSelectionModel().getSelection()[0];
        var QC_SEQ = (sm) ? sm.get('QC_SEQ') : '';

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            if (gubun == '1') {
                Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
            } else {
                showToast('알림', '저장하였습니다.');
            }
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (!record.get('SELECT_NAME')) {
                Ext.Msg.alert('알림', '입력항목을 입력하세요.');
                onCellEditFocus2(i, 'SELECT_NAME', grid);
                return;
            }

            if (record.dirty) {
                record.set('QC_SEQ', QC_SEQ);
                record.set('OPMAN_CODE', gUserId); 	// record에 있는 OPMAN_CODE 를 gUserId로 세팅
                record.set('IUD', 'IU');			// record에 있는 IUD 를 IU로 세팅				
            }
        }

        store.sync({
            success: function () {					// 서버에 전달 성공했을시 showToast 출력
                showToast('알림', '저장 하였습니다.');
            },
            callback: function () {
                store.reload();						// 함수 성공후 store 새로고침
            }
        });
    },

    onSelect: function (rowModel, record, index, eOpts) {
        var me = this;
        var grid = rowModel.view.grid;

        if (grid.itemId == 'grid_01') {
            me.getView().down('#onBtnNew03').setDisabled(true);
            me.getView().down('#onBtnDelete03').setDisabled(true);
            me.rRecord = record;

            var WORK_CODE = me.rRecord.get('WORK_CODE');

            if (WORK_CODE.trim() == '') {							 // WORK_CODE 공백이 ''값일때
                me.getView().down('#onBtnNew01').setDisabled(true);  //itemId : onBtnNew01 인 버튼 비활성화
                me.getView().down('#onBtnDelete01').setDisabled(true);	//itemId : onBtnDelete01 인 버튼 비활성화
                me.onViewDetail('000001', WORK_CODE);
                me.onViewDetail_02('000001', WORK_CODE);
            } else {
                me.getView().down('#onBtnNew01').setDisabled(false);	//itemId : onBtnNew01 인 버튼 활성화
                me.getView().down('#onBtnDelete01').setDisabled(false);	//itemId : onBtnDelete01 인 버튼 활성화
                me.onViewDetail('000001', WORK_CODE); // 추가
                me.onViewDetail_02('000001', WORK_CODE);
            }
        } else if (grid.itemId == 'grid_03') {
            var grid03 = me.getView().down('#grid_03');
            var sm = grid03.getSelectionModel().getSelection()[0];

            if (sm.get('INPUT_TYPE') == '3') {
                me.getView().down('#onBtnNew03').setDisabled(false);
                me.getView().down('#onBtnDelete03').setDisabled(false);
                me.getView().down('#grid_04').setVisible(true);
            } else {
                me.getView().down('#onBtnNew03').setDisabled(true);
                me.getView().down('#onBtnDelete03').setDisabled(true);
                me.getView().down('#grid_04').setVisible(false);
            }
            me.onView_grid04();
        }
    },

    onViewDetail: function (pFACTORY_CODE, pWORK_CODE) {			// pFACTORY_CODE, pWORK_CODE 파라미터를 받음
        var me = this;

        var grid = me.getView().down('#grid_02');
        var store = me.getViewModel().getStore('store_02');

        store.load({
            params: {
                FACTORY_CODE: pFACTORY_CODE,				//FACTORY_CODE 파라미터를 보냄
                WORK_CODE: pWORK_CODE						//WORK_CODE 파라미터를 보냄
            },
            success: function (records, operation, success) {
                if (store02.getCount() > 0) {					//store02있는 갯수가 0보다 클때
                    grid.getStore('store_02');					// grid에 store_02 를 얻고
                    grid.getSelectionModel().select(0);			// 그리가 선택된 모델에서 데이터를 선택
                }
            },
            callback: function (records, operation, success) {

            }
        });
    },

    onViewDetail_02: function (pFACTORY_CODE, pWORK_CODE) {
        var me = this;

        var grid = this.getView().down('#grid_03');

        var store = this.getViewModel().getStore('store_03');

        store.load({
            params: {
                FACTORY_CODE: pFACTORY_CODE,
                WORK_CODE: pWORK_CODE
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        //me.onView_grid04();
                        //me.rSelect02 = 0;

                        return;
                    }
                    grid.getView().refresh();
                    grid.getSelectionModel().select(me.rSelect02);
                }
            }
        });
    },

    onViewDetail_03: function (pFACTORY_CODE, pWORK_CODE) {
        var me = this;

        var grid = this.getView().down('#grid_04');
        var store = this.getViewModel().getStore('store_04');

        store.load({
            params: {
                FACTORY_CODE: pFACTORY_CODE,
                WORK_CODE: pWORK_CODE
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    grid.getView().refresh();					//grid 데이터 초기화
                    grid.getSelectionModel().select(me.rSelect03);
                }
            }
        });
    },

    onBtnClick: function (btn) {
        var me = this;

        switch (btn.itemId) {						//btn itemId 일때 case 문 실행
            case 'onBtnNew01': {					// onBtnNew01 일때 onBtnNew01(btn) 함수 실행
                me.onBtnNew01(btn);
                break;
            }
            case 'onBtnDelete01': {
                me.onBtnDelete01(btn);
                break;
            }

            case 'onBtnNew02': {
                me.onBtnNew02(btn);
                break;
            }

            case 'onBtnDelete02': {
                me.onBtnDelete02(btn);
                break;
            }

            case 'onBtnNew03': {
                me.onBtnNew03(btn);
                break;
            }

            case 'onBtnDelete03': {
                me.onBtnDelete03(btn);
                break;
            }
        }
    },

    onOpenWindow: function (field) { // 불량항목 윈도우 팝업창 오픈
        var me = this;

        switch (field.itemId) { 		//field itemId 일때 실행
            case 'QC_CODE': {			//field itemId가 QC_CODE 일때
                var win;
                if (!win) {
                    win = Ext.create('iPlusERP.view.PR.WPR100.WPR107_WIN01'); // WPR107_WIN01 윈도우 팝업창 생성
                    win.getController().pCtrl = me;							  // win 팝업창에 컨트롤단에 pCtral = me	
                    win.getController().pLocation = field;					  // win 팝업창에 컨트롤단에 pLocation = field
                    win.getController().pParam1 = '';						  // win 팝업창에 컨트롤단에 pParam1 = ''
                    win.getController().pParam2 = '';						  // win 팝업창에 컨트롤단에 pParam2 = ''
                    win.getController().onView();							   // win 팝업창에 컨트롤단에 onView 함수 실행
                }
                win.show();												// 팝업창을 show 한다.
                break;
            }
        }
    },

    onSet_GubunText: function (field, pRecord) {		//윈도우 그리드에 있는 레코드 더블클릭시 textfield에 출력
        var me = this;

        var record = field.ownerCt.context.record;

        record.set('QC_NAME_ORIN', pRecord.get('QC_NAME'));		//field.dataIndex를  QC_NAME 세팅
        record.set('QC_CODE', pRecord.get('QC_CODE'));			//QC_CODE에 가져온 QC_CODE 로 세팅
        record.set('QC_NAME', pRecord.get('QC_NAME'));			//QC_NAME에 가져온 QC_CODE 로 세팅
    },

    onBeforeEdit: function (editor, context, eOpts) {
        var me = this;

        var grid = me.getView().down('#grid_03');
        var sm = grid.getSelectionModel().getSelection()[0];

        if (context.field == 'ORDERBY_SEQ') {
            if (sm.get('INPUT_TYPE') != '2') {
                return false;
            }
        }
    },

    onChange: function (field, value) {
        var me = this;

        switch (field.itemId) {
            case 'cbo_WorkCenter': {
                field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
                me.onView();
                break
            }
        }
    },

    onClearTriggerClick: function (field) {
        var me = this;

        field.setValue('');
    },

    onRenderer_Work: function (value, meta, record) {
        var me = this;

        var store = this.getViewModel().getStore('storeCombo_02');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    }

});