/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 기안업무구분등록 window
 * 파  일  명 : FrmST102_01_Window
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.28
 * 테  이  블 : TSA317D	
 * 
 * 설      명 : 기안업무구분등록window controller
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.FrmST102_01_Window_Controller', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.FrmST102_01_Window',

    rSelectRecord: false,

    init: function () {
        this.control(
            {
                'FrmST102_01_Window': {
                    boxready: 'onBoxReady',
                },
                'FrmST102_01_Window #gridFrmST102_01_Window': {
                    drop: 'onDropGridFrmST102_01_Window'
                },
            }
        );

    },

    onBoxReady: function () {
        var me = this;

        me.onView()
    },

    onSelect: function (grid, record, index, eOpts) {
        var me = this;

        me.rSelectRecord = record;
    },

    // 신규
    onNew: function () {
        var me = this;

        var grid = me.getView().down('#gridFrmST102_01_Window_01');
        var store = me.getViewModel().getStore('storeFrmST102_01_Win')

        var newRec = {
            CODE_NAME: '' // 분류
        }

        store.add(newRec);
    },

    // 조회
    onView: function () {
        var me = this;

        var grid = me.getView().down('#gridFrmST102_01_Window_01')
        var store = me.getViewModel().getStore('storeFrmST102_01_Win');

        store.load({

            callback: function (records, operation, success) {
                if (success) {

                    if (records.length == 0) {
                        me.rSelectRecord = false;
                        return;
                    }

                }
            }
        });
    },

    // 저장
    onReg: function () {
        var me = this;

        // 그리드 유효성 검사
        if (!me.onCheckTSA317D()) {
            return;
        }

        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

        // 저장
        me.onSyncFrmST102_01_Win();
    },

    // 그리드 유효성 검사
    onCheckTSA317D: function () {
        var me = this;

        let isThere = true;

        const grid = me.getView().down('#gridFrmST102_01_Window');
        const store = me.getViewModel().getStore('storeFrmST102_01_Win');

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (!record.get('CODE_NAME')) { // 분류 빈 값일 경우
                onCellEditFocusAlert(i, 'CODE_NAME', grid); // 공통(JS) =>  그리드 값 유효성 체크 알림
                return;
            }

            for (var j = i + 1; j < store.getCount(); j++) {
                var rec = store.getAt(j)

                if (record.get('CODE_NAME') == rec.get('CODE_NAME')) {
                    Ext.Msg.alert('알림', '분류명이 중복되었습니다')
                    return;
                }
            }
        }

        return isThere;
    },

    // 저장
    onSyncFrmST102_01_Win: function () {
        var me = this;

        const grid = me.getView().down('#gridFrmST102_01_Window');
        const store = me.getViewModel().getStore('storeFrmST102_01_Win');

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_Win_IUD',
            params: {
                items: Ext.encode(me.onItemsTSA317D())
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
                    store.reload();
                    return;
                }

                me.onView();
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    onItemsTSA317D: function () {
        var me = this;

        let items = [];
        const store = me.getViewModel().getStore('storeFrmST102_01_Win');


        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.dirty) { // 수정된 상태
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');

                items.push(record.data);
            }
        }

        return items;
    },

    // 삭제
    onDelete: function () {
        var me = this;
        const store = me.getViewModel().getStore('storeFrmST102_01_Win');

        let isThere = false;
        let delItems = [];
        let items = [];

        store.each(function (record) {

            if (record.get('DELETE')) {
                isThere = true;

                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'D');

                delItems.push(record);
                items.push(record.data);
            }
        });

        if (!isThere) {
            Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID); // 공통JS => 대상 선택 알림
            return;
        }

        Ext.MessageBox.show({
            title: replaceLocale(TITLE_INFO),
            msg: replaceLocale(MESSAGE_DELETE_GRID),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            fn: function (mag) {
                if (mag == 'yes') {

                    store.sync({
                        success: function (response, response2) {
                            me.getView().getEl().unmask();
                            showToast(TITLE_INFO, MESSAGE_DELETE);
                            store.remove(delItems);
                        },
                        failure: function () {
                            me.getView().getEl().unmask();
                        }
                    });
                }
            }
        });
    },

    // 드래그 그리드(gridFrmST102_01_Window)
    onDropGridFrmST102_01_Window: function () {
        var me = this;

        var store = me.getViewModel().getStore('storeFrmST102_01_Win');
        store.each(function (record, idx) {
            record.set('VIEW_SEQ', idx + 1);
        })
    },
});