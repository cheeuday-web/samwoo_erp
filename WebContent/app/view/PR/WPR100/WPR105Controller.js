/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 중지항목 등록
 * 파  일  명 : WPR105Controller
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.12.28
 * 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력 
 *    1. 2018.12.28
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 * 
 * 설      명 : 중지항목등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR100.WPR105Controller', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WPR105',

    rSelectRecord: false,
    init: function () {
        this.control(
            {
                'WPR105_VW': {
                    boxready: 'onBoxReady'
                },
                // 'WPR105_VW button': {
                //     click: 'onBtnClick'
                // }
            }
        );
        this.onView();
    },

    onBoxReady: function () {
        var me = this;
    },

    onNew: function (btn) {
        var me = this;

        var grid = btn.up('grid');
        var store = grid.getStore();

        var record = {
            WORK_STOP_NAME: '',
            WORK_STOP_CODE: '',
            WORK_STOP_DESC: '',
            WORKCENTER_NAME: '',
            WORKCENTER_CODE: '',
            WORK_NAME: '',
            WORK_CODE: '',
            DELETE_FLAG: false,
        };

        store.add(record);

        onCellEditFocus2(store.getCount() - 1, 1, grid);
    },

    onView: function () {
        var me = this;

        var grid = me.getView().down('#gridWPR105_01');
        var store = me.getViewModel().getStore('storeWPR105_01');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            }
        });
    },

    // 저장
    onReg: function () {
        var me = this;

        // grid 유효성 검사
        if (!me.onCheckWPR105()) {
            return;
        }

        // 저장
        me.onSyncWPR105();
    },

    // grid 유효성 검사
    onCheckWPR105: function () {
        var me = this;
        let isThere = true;

        const grid = me.getView().down('#gridWPR105_01');
        const store = me.getViewModel().getStore('storeWPR105_01');

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인 

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (!record.get('WORK_STOP_NAME')) { // 중지항목명이 빈 값일 경우
                onCellEditFocusAlert(i, 'WORK_STOP_NAME', grid); // 공통(JS) =>  그리드 값 유효성 체크 알림
                return;
            }
        }

        return isThere;
    },

    // 저장(1)
    onSyncWPR105: function () {
        var me = this;

        const grid = me.getView().down('#gridWPR105_01');
        const store = me.getViewModel().getStore('storeWPR105_01');

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR105_01_IUD',
            params: {
                items: Ext.encode(me.onItemsWPR105())
            },
            success: function (response, record) {

                me.getView().getEl().unmask();

                var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                if (obj && obj.success == 'false') {
                    Ext.MessageBox.show({
                        title: TITLE_ERROR,
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK
                    });
                    return;
                }

                me.onView();
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    // 저장 [params]
    onItemsWPR105: function () {
        var me = this;

        let items = [];
        const store = me.getViewModel().getStore('storeWPR105_01');

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.dirty) {
                record.set('FACTORY_CODE', gFactoryCode);
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');

                items.push(record.data);
            }
        }

        return items;
    },

//    onRemove: function (grid, rowIndex, colIndex) {
//        var me = this;
//
//        grid.getSelectionModel().select(rowIndex);
//        var sm = grid.getSelectionModel().getSelection()[0];
//        var store = grid.getStore();
//
//
//        if (sm) {
//            Ext.MessageBox.show({
//                title: '알림',
//                msg: '정말로 삭제하시겠습니까?',
//                buttons: Ext.Msg.YESNO,
//                icon: Ext.MessageBox.WARNING,
//                buttonText: {
//                    yes: '예(Y)',
//                    no: '아니요(N)'
//                },
//                fn: function (btn) {
//                    if (btn == 'yes') {
//                        sm.set('FACTORY_CODE', gFactoryCode);
//                        sm.set('OPMAN_CODE', gUserId);
//                        sm.set('IUD', 'D');
//                        store.remove(sm);
//
//                        store.sync({
//                            success: function () {
//                                showToast('알림', '삭제 하였습니다.');
//                                me.onView();
//                            },
//                            callback: function () {
//
//                            }
//                        });
//                    }
//                }
//            });
//        }
//
//    },

    // onBtnClick: function (btn) {
    //     var me = this;

    //     switch (btn.itemId) {
    //         case 'onBtnNew': {
    //             me.onNew(btn);
    //             break;
    //         }
    //     }
    // },

    //  사용공정 open window
    onOpenWindow_Grid: function (field) {
        var me = this;

        if (field.dataIndex == 'WORK_NAME') {
            var win;
            if (!win) {
                win = Ext.create('iPlusERP.view.CO.WCO500.WCO501_WIN01');
                win.getController().pCtrl = me;
                win.getController().pLocation = field.up('grid');
                win.getController().pSingleFlag = '1';
                win.getController().pParam1 = '';
                win.getController().pParam2 = '';
                win.down('#panel_BtnAll').setHidden(true);
                win.down('#grid_02').setHidden(true);
                win.getController().onView();
            }
            win.show();
        }
    },

    onSet_WORK_Single: function (grid, record) {
        var me = this;

        var sm = grid.getSelectionModel().getSelection()[0];

        sm.set('WORKCENTER_CODE', record.get('WORKCENTER_CODE'));
        sm.set('WORKCENTER_NAME', record.get('WORKCENTER_NAME'));
        sm.set('WORK_CODE', record.get('WORK_CODE'));
        sm.set('WORK_NAME', record.get('WORK_NAME'));
    }

});