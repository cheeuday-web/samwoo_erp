/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>제품검사등록
 * 파  일  명 : WQC202_WIN01_CT.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2024.11.20
 * 수정이력
 *    1. 2024.11.20
 *       - 수정자   : 박우재
 *       - 수정내역 :
 * 설      명 : 제품검사등록 조회 및 변경하는 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.QC.WQC200.WQC202_WIN01_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WQC202_WIN01_CT',

    rSelect: 0,
    rRecord: false,
    rViewOption: 'new',

    init: function () {
        this.control({
            'WQC202_WIN01 #tf_Search': {
                specialkey: this.onKeyPress,
            },
            WQC202_WIN01: {
                drop: function (node, data, overModel, dropPosition) {
                    const grid = data.view;
                    const store = grid.getStore();

                    store.each(function (record, index) {
                        record.set('VIEW_SEQ', index + 1);
                        record.set('OPMAN_CODE', gUserId);
                        record.set('IUD', 'IU');
                    });
                },
            },
        });

        this.onInit();
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onInit()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onInit: function () {
        var me = this;

        me.onView();
    },

    onKeyPress: function (textfield, event, options) {
        var me = this;

        if (event.getKey() == event.ENTER) {
            me.onView();
        }
    },

    // 조회버튼 클릭
    onView: function () {
        var me = this;

        const grid = me.getView().down('#grid_01');
        const store = me.getViewModel().getStore('gridStore_01');

        let SEARCH_NAME = me.getView().down('#tf_Search').getValue();

        store.load({
            params: {
                SEARCH_NAME: SEARCH_NAME,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length > 0) {
                    }
                }
            },
        });
    },

    /*
     * 행추가 버튼 기능
     */
    onBtnNew: function (btn) {
        var me = this;

        const grid = me.getView().down('#grid_01');
        const store = me.getViewModel().getStore('gridStore_01');

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            // INSPECT_NAME이 비어있는지 확인
            if (record.get('INSPECT_NAME') === '') {
                showToast('알림', '검사항목을 입력해주세요.');
                return; // INSPECT_NAME이 빈 값일 경우 추가하지 않음
            }

            var record = {
                INSPECT_NAME: '',
                INSPECT_CODE: 0,
                VIEW_SEQ: 0,
                IUD: 'IU',
                OPMAN_CODE: gUserId,
                DELETE: 0,
            };
        }

        // store.add(store);
        store.insert(0, record);
        onCellEditFocus2(0, 'INSPECT_NAME', grid);
    },
    /*
     * 행삭제 버튼기능
     */
    onBtnDelete: function (btn) {
        var me = this;

        var grid = btn.up('grid');
        var store = grid.getStore();
        var sm = grid.getSelectionModel().getSelection()[0];

        Ext.MessageBox.show({
            title: replaceLocale('알림'),
            msg: replaceLocale('선택하신 코드를 삭제하시겠습니까?'),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
                yes: replaceLocale('예'),
                no: replaceLocale('아니요'),
            },
            fn: function (btn) {
                if (btn == 'yes') {
                    for (var i = 0; i < store.getCount(); i++) {
                        var rec = store.getAt(i);
                        if (rec.get('DELETE')) {
                            store.remove(rec);
                        }
                    }

                    store.sync({
                        success: function () {
                            showToast(replaceLocale('알림'), replaceLocale('삭제 하였습니다.'));
                        },
                        callback: function () {
                            me.onView();
                        },
                    });
                }
            },
        });
    },
    /*
     * 저장
     */
    onReg: function () {
        var me = this;

        if (me.onItemWQC110_MAIN() == null) {
            showToast(TITLE_INFO, MESSAGE_CHECK_STORE);
            return;
        }

        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_WIN01_IUD',
            params: {
                TQC111VO: Ext.encode(me.onItemWQC110_MAIN()), //메인VO
            },
            success: function (response) {
                var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                if (obj && obj.success == 'false') {
                    me.getView().getEl().unmask();
                    Ext.MessageBox.show({
                        title: TITLE_ERROR,
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK,
                    });
                    return;
                }
                showToast(TITLE_INFO, MESSAGE_REG);
                me.getView().getEl().unmask();
                me.onView();
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    onItemWQC110_MAIN: function () {
        var me = this;

        var grid = me.getView().down('#grid_01');
        const store = grid.getStore();
        let items = [];

        var modifiedRecords = store.getModifiedRecords(); //수정여부확인
        var removedRecords = store.getRemovedRecords(); //삭제여부확인

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            return items;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.get('INSPECT_NAME') === '') {
                showToast('알림', '검사항목을 입력해주세요.');
                return; // INSPECT_NAME이 빈 값일 경우 추가하지 않음
            }

            if (record.dirty) {
                record.set('IUD', 'IU');
                record.set('OPMAN_CODE', gUserId);

                if (record.get('DELETE') == true) {
                    record.set('IUD', 'D');
                }
                items.push(record.data);
            }
        }

        return items;
    },
});
