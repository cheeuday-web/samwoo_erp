/***************************************************************************
 * 프로그램명 : 생산/개발관리 > RFID 관리 > 파렛트 등록
 * 파  일  명 : WPR601Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.06.21
 * 테  이  블 : TMA810	
 * 참조 테이블: TMA815, TIN114, TCO101
 * 
 * 설      명 : 파렛트 등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR600.WPR601Controller', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WPR601',

    rSelectRecord: false,

    init: function () {
        this.control(
            {
                'WPR601': {
                    boxready: 'onBoxReady'
                },
                'WPR601 #gridWPR601_01': {
                    select: 'onSelect'
                }
            }
        );

    },

    onBoxReady: function () {
        var me = this;
    },

    onSelect: function (grid, record, index, eOpts) {
        var me = this;

        me.rSelectRecord = record;
    },

    // 파렛트 등록 내역 조회 
    onView: function () {
        var me = this;

        var grid = me.getView().down('#gridWPR601_01')
        var store = me.getViewModel().getStore('storeWPR601_01');

        store.load({
            params: {
                USER_ID: gUserId,
                PALLET_TYPE: me.getView().down('#tf_PALLET_TYPE').getValue(), // 파렛트유형
                REG_NAME: me.getView().down('#tf_REG_MAN_NAME').getValue(),   // 등록자
                FROMDATE: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),  // 등록일
                TODATE: Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd'),      // 등록일
                PLANT_CODE: me.getView().down('#tf_PLANT_CODE').getValue(),  // 사업장
                STATUS_GBN: me.getView().down('#tf_STATUS_GBN').getValue()   // 파렛트 상태
            },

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

    // 파렛트 입력 내역 저장
    onReg: function () {
        var me = this;

        // 그리드 유효성 검사
        if (!me.onCheckTMA810()) {
            return;
        }

        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

        // 저장
        me.onSynctma810();
    },

    // 그리드(TMA810) 유효성 검사 
    onCheckTMA810: function () {
        var me = this;

        let isThere = true;

        const grid = me.getView().down('#gridWPR601_01');
        const store = me.getViewModel().getStore('storeWPR601_01');

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (!record.get('PLANT_CODE')) { // 사업장 빈 값일 경우
                onCellEditFocusAlert(i, 'PLANT_CODE', grid); // 공통(JS) =>  그리드 값 유효성 체크 알림
                return;
            }

            if (!record.get('PALLET_TYPE')) { // 파렛트유형 빈 값일 경우
                onCellEditFocusAlert(i, 'PALLET_TYPE', grid); // 공통(JS) =>  그리드 값 유효성 체크 알림
                return;
            }
            if (!record.get('STATUS_GBN')) { // 파렛트상태 빈 값일 경우
                onCellEditFocusAlert(i, 'STATUS_GBN', grid); // 공통(JS) =>  그리드 값 유효성 체크 알림
                return;
            }
            if (record.dirty) {
                record.set('OPMAN_CODE', gUserId);
            }
        }

        return isThere;
    },

    // 그리드(TMA810) 저장 관련
    onSynctma810: function () {
        var me = this;

        const grid = me.getView().down('#gridWPR601_01');
        const store = me.getViewModel().getStore('storeWPR601_01');

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/PR/WPR600/jvWPR601_01_IUD',
            params: {
                items: Ext.encode(me.onItemsWPR601())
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

    // 그리드(TMA810) 저장 관련 (params)
    onItemsWPR601: function () {
        var me = this;

        let items = [];
        const store = me.getViewModel().getStore('storeWPR601_01');
        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.dirty) { // 수정된 상태
                record.set('FACTORY_CODE', gFactoryCode);
                record.set('INPUT_DATE2', Ext.util.Format.date(record.get('INPUT_DATE'), 'Ymd'));  // 입출일
                record.set('STATUS_CHANGE_DATE2', record.get('STATUS_CHANGE_DATE') ? Ext.util.Format.date(record.get('STATUS_CHANGE_DATE'), 'Ymd') : ''); // 파렛트 상태 변경일
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');

                items.push(record.data);
            }
        }

        return items;
    },

    // 돋보기창 => 파렛트유형(1)
    onSearch_Common: function (field) {
        var me = this;

        var win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');
        win.getController().pCtrl = me;             // 호출한 부모 컨트롤
        win.getController().pLocation = field;
        win.getController().pSingleFlag = '1';      // 싱글선택 유무
        win.getController().pParam1 = '347';        // 파라미터1
        win.getController().pParam2 = '';           // 파라미터2
        win.down('grid').setTitle('파렛트유형 ' + replaceLocale(' 선택') + '<span style="font-size:12px;">(' + replaceLocale('공통코드') + ':347' + ')');
        win.show();
        win.getController().onView();
    },
    // 돋보기창 => 파렛트유형(2)
    onSet_GubunText: function (field, record) {
        var me = this;

        me.rSelectRecord.set('PALLET_TYPE', record.get('CODE_NAME'));
        me.rSelectRecord.set('PALLET_TYPE_CODE', record.get('CODE_ID2'));
    },

    // 사업장 (CODE_NAME으로 반환)
    onRenderer_PLANT_CODE: function (value, meta, record) {
        var me = this;

        const store = this.getViewModel().getStore('cboStore_plantCode');
        if (value) {
            var findRecord = store.findRecord('CODE_ID2', value);
            if (findRecord) {
                return findRecord.get('CODE_NAME_FULL');
            }
        }
    },

    // 파렛트상태 (CODE_NAME으로 반환)
    onRenderer_STATUS_GBN: function (value, meta, record) {
        var me = this;

        const store = this.getViewModel().getStore('cboStore_statusGbn');
        if (value) {
            var findRecord = store.findRecord('CODE_ID2', value);
            if (findRecord) {
                return findRecord.get('CODE_NAME_FULL');
            }
        }
    },

    // 등록일 관련
    onKeyUp_Search: function (field, event) {
        if (event.getKey() == event.ENTER) {
            this.onView();
        }
    }


});