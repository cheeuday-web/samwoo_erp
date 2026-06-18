/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 공정그룹등록
 * 파  일  명 : WPR104Controller.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.11.23
 * 테  이  블 : TPR101	
 * 참조 테이블: 
 * 수정이력 
 *    1. 2018.11.23
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *    2. 2023.08.08
 *       - 수정자   : 김유진
 *       - 수정내역 : 

 * 설      명 : 작업장을 등록하는 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR100.WPR104Controller', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WPR104',

    rSelectRecord: false,

    init: function () {
        this.control(
            {
                'WPR104': {
                    boxready: 'onBoxReady'
                }
            }
        );

        //onSetCommonCombo(this, 'storeCombo_01', '134', '1'); // 생산부서 ( '1' : 콤보박스 먼저 셋팅하고 onView 실행.  callback 후에 onView를 실행함)
    },

    onBoxReady: function () {
        var me = this;
    },

    // grid 조회 
    onView: function () {
        var me = this;

        var store = me.getViewModel().getStore('storeWPR104_01');
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode
            },
            callback: function (recrods, op, success) {
                if (success) {
                    me.rSelectRecord = false;
                    return;
                }
                const findRecord = store.findRecord('WORKCENTER_NAME', me.rSelectRecord ? me.rSelectRecord.get('WORKCENTER_NAME') : '', 0, false, false, true);
                me.rSelectRecord = findRecord ? findRecord : store.getAt(store.getCount() - 1);

                grid.setSelection(me.rSelectRecord);
                grid.getView().focusRow(me.rSelectRecord, true);
            }
        });
    },

    // grid 행추가 
    onAddRow: function (btn) {
        var me = this;

        var grid = me.getView().down('#gridWPR104_01');
        var store = me.getViewModel().getStore('storeWPR104_01')

        var record = {
            FACTORY_CODE: gFactoryCode,
            WORKCENTER_CODE: '',
            WORKCENTER_NAME: '',
            PROD_DEPT_CODE: '',
            PLANT_CODE: gPlantCode,
            DELETE_FLAG: false,
            WORKCENTER_DESC: '',
            OPMAN_CODE: gUserId,
            IUD: 'IU'
        };
        store.add(record);

        const findRecord = store.findRecord('WORKCENTER_NAME', me.rSelectRecord ? me.rSelectRecord.get('WORKCENTER_NAME') : '', 0, false, false, true);
        me.rSelectRecord = findRecord ? findRecord : store.getAt(store.getCount() - 1);

        grid.setSelection(me.rSelectRecord);
        grid.getView().focusRow(me.rSelectRecord, true);
    },

    // grid 저장
    onReg: function () {
        var me = this;

        // grid 유효성검사
        if (!me.onCheckWPR104()) {
            return;
        }

        // 저장
        me.onSyncWPR104();

    },

    // grid 유효성 검사
    onCheckWPR104: function () {
        var me = this;
        let isThere = true;

        const grid = me.getView().down('#gridWPR104_01');
        const store = me.getViewModel().getStore('storeWPR104_01');

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인 

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (!record.get('WORKCENTER_NAME')) { // 공정그룹명이 빈 값일 경우
                onCellEditFocusAlert(i, 'WORKCENTER_NAME', grid); // 공통(JS) =>  그리드 값 유효성 체크 알림
                return;
            }
        }

        return isThere;
    },

    // 저장(1)
    onSyncWPR104: function () {
        var me = this;

        const grid = me.getView().down('#gridWPR104_01');
        const store = me.getViewModel().getStore('storeWPR104_01');

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR104_01_IUD',
            params: {
                items: Ext.encode(me.onItemsWPR104())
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
                    me.onView();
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
    onItemsWPR104: function () {
        var me = this;

        let items = [];
        const store = me.getViewModel().getStore('storeWPR104_01');

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.dirty) {
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');

                items.push(record.data);
            }
        }

        return items;
    },

    onRenderer_storeCombo_01: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('storeCombo_01');
        var record = store.findRecord('CODE_ID', value);
        if (record) {
            value = record.get('CODE_NAME');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    }

});