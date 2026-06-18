Ext.define('iPlusERP.view.common.window.AddKeepController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.AddKeep',

    pSingleFlag: true, // 싱글선택유무 (기본 : single)
    rWinApplyFlag: false, // 적용 팝업창 알림 유무

    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 세틸할곳 메인
    pLocationSub: false, // 호출한 부모에서 세팅할곳 서브

    init: function () {
        this.control({
            AddKeep: {
                boxready: 'onBoxReady',
            },
        });
    },

    onBoxReady: function () {
        var me = this;

    },

    onReg: function () {
        var me = this;

        const store = me.getViewModel().getStore('gridStore_KEEP')

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
            return;
        };

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (!record.get('KEEP_NAME')) {
                onCellEditFocusAlert(i, 'KEEP_NAME', grid);
                return;
            }

            if (record.dirty) {
                record.set('IUD', 'IU');
                record.set('OPMAN_CODE', gUserId);
            }
        }

        store.sync({
            success: function () {
                Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_REG));
                store.reload();
            },
            callback: function () {

            }
        });
    },

    onDelete: function () {
        var me = this;

        const store = me.getViewModel().getStore('gridStore_KEEP')
        store.sync({
            success: function () {
                Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_REG));
                store.reload();
            },
            callback: function () {

            }
        });
    },

    onAddUsers: function (btn) {
        var me = this;

        const win = Ext.create('iPlusERP.view.common.window.AddUsers');

        win.getController().pCtrl = me;
        win.getController().pLocation = btn.up('grid');
        win.getController().pSingleFlag = true; // 단일여부
        win.getController().pOverapFlag = false; // 중복여부

        win.show();
    },

    onSetSingleUser: function (grid, pRecord) {
        var me = this;

        const record = grid.getSelection()[0];
        record.set('LINK_USER_NAME_CODE', pRecord.get('EMPLOYEE_NO'));
        record.set('LINK_USER_NAME', pRecord.get('BASE_NAME'));

    },

    onCleanUsers: function (field) {
        var me = this;

        const grid = field.up('grid');
        const record = grid.getSelection()[0];

        field.setValue('');
        record.set('LINK_USER_NAME_CODE', '');
        record.set('LINK_USER_NAME', '');
    },

    onDelKeep: function (grid, rowIndex, colIndex) {
        var me = this;

        const record = grid.getStore().getAt(rowIndex);

        if (!record.get('PROCESS_FLAG')) {
            grid.getStore().remove(record);
            return;
        }

        grid.setSelection(rowIndex);

        Ext.MessageBox.show({
            title: replaceLocale('알림'),
            msg: replaceLocale('선택하신 보관함을 삭제하시겠습니까?'),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            fn: function (btn) {
                if (btn == 'yes') {
                    record.set('IUD', 'D2');
                    record.set('OPMAN_CODE', gUserId);

                    me.onDelete();
                }
            }
        });
    }
});
