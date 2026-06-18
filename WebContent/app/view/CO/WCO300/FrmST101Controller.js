/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 기안서서식 관리
 * 파  일  명 : FrmST101Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.28
 * 테  이  블 : TSA317	
 * 참조 테이블: 
 * 
 * 설      명 : 기안서서식 관리 Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.FrmST101Controller', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.FrmST101',

    rSelectRecord: false,
    rRecord: false, // 조회된 레코드

    init: function () {
        this.control(
            {
                'FrmST101': {
                    boxready: 'onBoxReady',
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

    // 조회
    onView: function () {
        var me = this;

        const store = me.getViewModel().getStore('cboStore_CATA_GBN_CODE');
        store.reload();

    },

    // 저장
    onReg: function () {
        var me = this;

        // 콤보박스 유효성 검사
        if (!me.onCheckTSA317()) {
            return;
        }

        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

        // 저장 기능
        me.onSyncFrmST101();
    },

    // 콤보박스 유효성 검사
    onCheckTSA317: function () {
        var me = this;

        let isThere = true;

        const form = me.getView().down('#formMain').getForm();
        const record = form.getValues();

        if (record.CATA_GBN_CODE == '') {
            Ext.Msg.alert('알림', '구분을 선택해주세요')
            return;
        }

        return isThere;
    },

    // 저장 기능
    onSyncFrmST101: function () {
        var me = this;

        const form = me.getView().down('#formMain').getForm();

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST101_01_IUD',
            params: {
                TSA317VO: Ext.encode(me.onItemsTSA317(form))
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

                showToast(TITLE_INFO, MESSAGE_REG);
                me.onView();
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    // 저장 (params)
    onItemsTSA317: function (form) {
        var me = this;

        const record = form.getValues();
        record.GBN_CNT = editorFrmST101.html.get();
        record.IUD = 'IU';
        record.OPMAN_CODE = gUserId;

        return record;

    },

    // 구분 
    onGetGbn_TSA317: function (cbo) {
        var me = this;

        var store = me.getViewModel().getStore('cboStore_CATA_GBN_CODE');
        store.load({
            params: {
                GBN: cbo.getValue(),
                EABUS_NO: '001'
            },
            callback: function (records, op, success) {
                if (success) {

                }
            }
        });
    },

    //  cbo CATA_GBN_CODE 선택후 저장된 양식 보여주기
    cboGBN_CNT: function (combo, records, eOpts) {
        var me = this

        if (me.getView().xtype == 'FrmST101') {
            editorFrmST101.html.set(records.get('GBN_CNT'));
        }
    }

});