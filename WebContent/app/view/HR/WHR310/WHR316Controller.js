Ext.define('iPlusERP.view.HR.WHR310.WHR316Controller', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WHR316_CT',

    init: function () {
        this.control({
            WHR315_VW_temp: {
                //afterrender: this.onAfterrender,
                boxready: 'onBoxReady',
            },
            'WHR315_VW_temp #WHR316_VW_Previous': {
                click: 'uLMonthPrevious',
            },
            'WHR315_VW_temp #WHR316_VW_Next': {
                click: 'uLMonthNext',
            },
            'WHR315_VW_temp combobox': {
                change: 'onComboChange',
            },
        });
    },

    onBoxReady: function () {
        var me = this;
        me.getView().down('#combo_01').setValue(gFactoryCode);
    },

    onAfterrender: function () {
        var me = this;
        me.onView();
    },

    onReg: function () {
        var me = this;

        if (me.canSaveGrid01()) {
            me.saveGrid01();
            return;
        }
        me.saveGrid02();
    },

    canSaveGrid01: function () {
        var grid = this.getView().down('#grid_01');
        var store = grid.getStore();

        return store.getModifiedRecords().length > 0;
    },

    saveGrid01: function () {
        var me = this;

        var grid = me.getView().down('#grid_01');
        var store = grid.getStore();

        var modifiedRecords = store.getModifiedRecords();

        Ext.each(modifiedRecords, function (rec) {
            rec.set('IRU', 'I');
        });

        store.sync({
            params: {
                FACTORY_CODE: gFactoryCode,
            },
            success: function () {
                showToast('알림', '저장 하였습니다.');
                store.reload();
            },
            callback: function () { },
        });
    },

    saveGrid02: function () {
        var me = this;

        var grid = me.getView().down('#grid_02');
        var store = grid.getStore();

        var modified = store.getModifiedRecords();
        var hasEmptyIRU = false;

        store.each(function (rec) {
            if (!rec.get('IRU')) {
                hasEmptyIRU = true;
                return false;
            }
        });

        if (!hasEmptyIRU && modified.length === 0) {
            Ext.Msg.alert('알림', '변경된 내용이 없습니다.');
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);
            var strIru = rec.get('IRU');

            if (rec.dirty == true || strIru == '') {
                rec.set('IRU', 'I');
            }
        }

        store.sync({
            params: {
                FACTORY_CODE: gFactoryCode,
                OPMAN_CODE: gUserId,
            },
            success: function () {
                showToast('알림', '저장 하였습니다.');
            },
            callback: function () {
                me.onView();
            },
            failure: function () { },
        });
    },

    onView: function () {
        var me = this;
        var grid = me.getView().down('#grid_01');
        var store = grid.getStore();

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
            },
            callback: function (records, op, success) {
                if (success) {
                    me.uLGetHdDate();
                }
            },
        });
    },

    uLGetHdDate: function () {
        var me = this;

        var nYymm = me.getView().down('#WHR316_VW_yymm').getValue();
        if (nYymm == null) {
            nYymm = '';
        } else {
            for (var i = 0; i < nYymm.length; i++) {
                nYymm = nYymm.replace('-', '');
            }
        }

        var store = this.getViewModel().getStore('store_02');

        store.load({
            params: {
                FACTORY_CODE: me.getView().down('#combo_01').getValue(),
                YYYYMM: nYymm,
            },
            callback: function (records, op, success) {
                if (success) {
                    var grid = me.getView().down('#grid_02');
                    var record = grid.store.getAt(0);
                    var iru = record.data['IRU'];
                    if (iru == '') {
                        me.getView().down('#WHR316_VW_RegGbn').setValue('<font  color="red">미저장</font>');
                    } else {
                        me.getView().down('#WHR316_VW_RegGbn').setValue('<font  color="blue">저장완료</font>');
                    }
                }
            },
        });
    },

    onRenderer_storeCombo_01: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('cboStore_CHUL_GBN1');
        var record = store.findRecord('CODE_ID2', value);
        if (record) {
            value = record.get('CODE_NAME_FULL');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    onRenderer_storeCombo_02: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('cboStore_CHUL_GBN2');
        var record = store.findRecord('CODE_ID2', value);
        if (record) {
            value = record.get('CODE_NAME_FULL');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    onRenderer_storeCombo_03: function (value, meta, rec) {
        var me = this;
        var store = me.getViewModel().getStore('cboStore_HD_GBN');
        var record = store.findRecord('CODE_ID2', value);
        if (record) {
            value = record.get('CODE_NAME_FULL');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    uLMonthPrevious: function () {
        var me = this;
        var strDate;

        var nYymm = me.getView().down('#WHR316_VW_yymm').getValue();

        strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
        var nDate = new Date(strDate);
        nDate = Ext.Date.add(nDate, Ext.Date.MONTH, -1);

        var mm = (nDate.getMonth() + 1).toString(); //January is 0!
        var yyyy = nDate.getFullYear().toString();
        mm = mm[1] ? mm : '0' + mm[0];
        me.getView().down('#WHR316_VW_yymm').setValue(yyyy + '-' + mm);

        me.onView();
    },

    uLMonthNext: function () {
        var me = this;
        var strDate;
        var nYymm = me.getView().down('#WHR316_VW_yymm').getValue();

        strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
        var nDate = new Date(strDate);
        nDate = Ext.Date.add(nDate, Ext.Date.MONTH, 1);

        var mm = (nDate.getMonth() + 1).toString(); //January is 0!
        var yyyy = nDate.getFullYear().toString();
        mm = mm[1] ? mm : '0' + mm[0];

        me.getView().down('#WHR316_VW_yymm').setValue(yyyy + '-' + mm);

        me.onView();
    },

    onComboChange: function (dv, newValue, oldValue, eOpts) {
        var me = this;

        switch (dv.itemId) {
            case 'combo_01':
                me.onView();
                break;
        }
    },
});
