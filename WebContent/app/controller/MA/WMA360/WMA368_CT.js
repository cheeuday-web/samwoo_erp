Ext.define('iPlusERP.controller.MA.WMA360.WMA368_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WMA368_CT',

    rRecord: false,
    rSelect: 0,

    init: function () {
        this.control({
            WMA368: {
                boxready: 'onBoxReady',
            },
            'WMA368 button': {
                click: 'onBtn_Click',
            },
            'WMA368 #grid_01': {
                select: 'onSelect',
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBoxReady
     * 내용설명 : 초기값 설정
     *-------------------------------------------------------------------------*/
    onBoxReady: function () {
        var me = this;

        me.onSetCombo01();
        me.onSetCombo02();
    },
    onSetCombo01: function () {
        var me = this;

        var store = this.getViewModel().getStore('cboStore_BUSINESS_KIND1');
        store.load({
            params: {
                GBN: 'A',
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo02: function (ITEM_KIND1) {
        var me = this;

        var store = this.getViewModel().getStore('cboStore_BUSINESS_KIND2');
        store.load({
            params: {
                GBN: 'A',
                KIND_CODE1: '002',
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onSelect()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onSelect: function (grid, record, index, eOpts) {
        var me = this;
        var store = me.getViewModel().getStore('gridStore_02');
        store.removeAll(); // store에 완전히 삭제가 안됨. clearData()를 해 줄 것.
        store.clearData();
        me.rRecord = record;
        me.rSelect = index;
        me.onView_03();
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtn_Click()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onBtn_Click: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_Search': {
                me.onView_SearchField(btn); // 검색어 적용
                break;
            }
            case 'btn_SearchReset': {
                me.onReset_SearchField(btn); // 검색어 초기화
                break;
            }
            case 'btn_OptionApply': {
                me.onView_OptionField(btn); // 선택사항 적용
                break;
            }
            case 'btn_OptionReset': {
                me.onReset_OptionField(btn); // 선택사항 초기화
                break;
            }
            case 'btn_save': {
                me.onSave(btn);
                break;
            }
            case 'btn_Set': {
                me.onSet(btn);
                break;
            }
            case 'onDelete_grid03': {
                me.onDelete_grid03(btn);
                break;
            }
        }
    },

    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down('#searchCust').getValue(),
            search2 = me.getView().down('#searchBussNo').getValue();
        if (search1 || search2) {
            btn.up('button').setText('검색어 설정됨');
        } else {
            btn.up('button').setText('검색어');
        }

        var menu = btn.up('toolbar').ownerCt;
        menu.hide();

        me.onView();
    },

    onReset_SearchField: function (btn) {
        var me = this;

        btn.up('button').setText('검색어');

        me.getView().down('#searchCust').setValue('');
        me.getView().down('#searchBussNo').setValue('');
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_OptionField()
     * 내용설명 : 사업장 적용
     *-------------------------------------------------------------------------*/
    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down('#combo_01').getValue();
        var opt2 = me.getView().down('#combo_02').getValue();

        if (opt1 || opt2) {
            btn.up('button').setText('선택사항 설정됨');
        } else {
            btn.up('button').setText('선택사항');
        }

        var menu = btn.up('toolbar').ownerCt;
        menu.hide();

        me.onView();
    },

    onReset_OptionField: function (btn) {
        var me = this;

        btn.up('button').setText('선택사항');

        me.getView().down('#combo_01').setValue('002');
        me.getView().down('#combo_02').setValue();
    },

    onSave: function (btn) {
        var me = this;
        var grid = me.getView().down('#grid_02');
        var store = me.getViewModel().getStore('gridStore_02');

        if (store.getCount() == 0) {
            Ext.Msg.alert('알림', '저장할 내역이 없습니다.');
            return;
        }
        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            if (record.get('INSPECT_RESULT') == null || record.get('INSPECT_RESULT') === '') {
                Ext.Msg.alert('알림', '평가결과를 입력 해 주세요.');
                return;
            }

            if (record.get('INSPECT_COMMENT') == null || record.get('INSPECT_COMMENT') === '') {
                Ext.Msg.alert('알림', '조치사항을 입력 해 주세요.');
                return;
            }

            if (record.dirty) {
                record.set('INSPECT_DATE', Ext.util.Format.date(me.getView().down('#df_Inspect_Date').getValue(), 'Ymd'));
                record.set('INSPECT_SEQ', 0);
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');
            }
        }
        store.sync({
            success: function () {
                showToast('알림', '저장 하였습니다.');
                me.onView();
            },
            callback: function () {},
        });
    },

    onSet: function (btn) {
        var me = this;
        var store = me.getViewModel().getStore('gridStore_02');
        store.removeAll(); // store에 완전히 삭제가 안됨. clearData()를 해 줄 것.
        store.clearData();
        if (!me.rRecord) {
            return;
        }
        const win = Ext.create('Ext.window.Window', {
            title: replaceLocale('업체평가항목 등록'),
            width: '40%',
            height: '60%',
            layout: 'fit',
            bodyPadding: 5,
            items: [
                {
                    xtype: 'grid',
                    itemId: 'grid_Win01',
                    selModel: 'cellmodel',
                    columnLines: true,
                    viewConfig: {
                        emptyText: window.localStorage.getItem('lang') == 'ko_KR' ? '<center>데이터가 없습니다.</center>' : '<center>No Data</center>',
                        stripeRows: true,
                        enableTextSelection: true,
                        plugins: [
                            {
                                ptype: 'gridviewdragdrop',
                            },
                        ],
                        listeners: {
                            drop: function (node, data, overModel, dropPosition, eOpts) {
                                var grid = win.down('#grid_Win01');
                                var store = grid.getStore();
                                store.each(function (record, idx) {
                                    record.set('VIEW_SEQ', idx + 1);
                                });
                            },
                        },
                    },
                    plugins: [
                        {
                            ptype: 'cellediting',
                            clicksToEdit: 1,
                        },
                    ],
                    store: Ext.create('Ext.data.Store', {
                        autoLoad: true,
                        fields: [{ name: 'CHECK_FLAG', type: 'bool' }],
                        proxy: {
                            type: 'ajax',
                            api: {
                                read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_WIN01_LIST?CUSTOMER_CODE=' + me.rRecord.get('CUSTOMER_CODE'),
                                create: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_WIN01_IUD',
                                update: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_WIN01_IUD',
                                destroy: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_WIN01_IUD',
                            },
                            reader: {
                                type: 'json',
                                rootProperty: 'data',
                            },
                            writer: {
                                type: 'json',
                                writeAllFields: true,
                                encode: true,
                                rootProperty: 'data',
                            },
                        },
                    }),
                    tbar: [
                        {
                            xtype: 'textfield',
                            itemId: 'searchCustCode',
                            fieldLabel: replaceLocale('거래처코드'),
                            labelWidth: 60,
                            labelSeparator: '',
                            enableKeyEvents: true,
                            readOnly: true,
                        },
                        {
                            xtype: 'textfield',
                            itemId: 'searchCustName',
                            fieldLabel: replaceLocale('거래처명'),
                            labelWidth: 60,
                            labelSeparator: '',
                            enableKeyEvents: true,
                            readOnly: true,
                        },
                        '->',
                        {
                            xtype: 'button',
                            text: replaceLocale('행추가'),
                            ui: 'default-small',
                            listeners: {
                                click: function (btn) {
                                    var grid = btn.up('window').down('#grid_Win01');
                                    var store = grid.getStore();

                                    var record = {
                                        CUSTOMER_CODE: '',
                                        COL_SEQ: 0,
                                        INSPECT_SCOPE: '',
                                        INSEPCT_NAME: '',
                                        VIEW_SEQ: 0,
                                        OPMAN_CODE: gUserId,
                                    };

                                    store.insert(store.getCount() + 1, record);
                                    grid.getSelectionModel().select(store.getCount() - 1);
                                },
                            },
                        },
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: replaceLocale('No'),
                        },
                        {
                            xtype: 'checkcolumn',
                            dataIndex: 'CHECK_FLAG',
                            text: replaceLocale('선택'),
                            width: 50,
                        },
                        {
                            xtype: 'gridcolumn',
                            text: replaceLocale('평가구분'),
                            dataIndex: 'INSPECT_SCOPE',
                            flex: 1,
                            editor: {
                                xtype: 'textfield',
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            text: replaceLocale('평가항목'),
                            dataIndex: 'INSPECT_NAME',
                            flex: 2,
                            editor: {
                                xtype: 'textfield',
                            },
                        },
                    ],
                },
            ],
            bbar: {
                ui: 'footer',
                items: [
                    '->',
                    {
                        xtype: 'button',
                        text: replaceLocale('저장'),
                        ui: 'default-small',
                        listeners: {
                            click: function (btn) {
                                var grid = btn.up('window').down('#grid_Win01');
                                var store = grid.getStore();

                                var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
                                var removedRecords = store.getRemovedRecords(); //삭제여부 확인
                                if (modifiedRecords.length == 0 && removedRecords.length == 0) {
                                    Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
                                    return;
                                }
                                for (var i = 0; i < store.getCount(); i++) {
                                    var record = store.getAt(i);
                                    if (record.dirty) {
                                        record.set('CUSTOMER_CODE', btn.up('window').down('#searchCustCode').getValue());
                                        record.set('OPMAN_CODE', gUserId);
                                        if (record.get('CHECK_FLAG')) {
                                            record.set('IUD', 'D');
                                        } else {
                                            record.set('IUD', 'IU');
                                        }
                                    }
                                }
                                store.sync({
                                    success: function () {
                                        showToast('알림', '저장 하였습니다.');
                                        store.reload();
                                    },
                                    callback: function () {},
                                });
                            },
                        },
                    },
                    {
                        xtype: 'button',
                        text: replaceLocale('적용'),
                        ui: 'default-small',
                        listeners: {
                            click: function (btn) {
                                var grid = btn.up('window').down('#grid_Win01');
                                var store = grid.getStore();
                                var searchRecord = [];
                                for (var i = 0; i < store.getCount(); i++) {
                                    var record = store.getAt(i);
                                    if (record.get('COL_SEQ') == 0) {
                                        showToast('알림', '저장 후 적용할 수 있습니다.');
                                        return;
                                    }
                                    searchRecord.push(record);
                                }
                                if (searchRecord.length === 0) {
                                    showToast('알림', '적용할 내용이 없습니다.');
                                    return;
                                } else {
                                    me.onSetInspectContent(searchRecord);
                                }
                                win.close();
                            },
                        },
                    },
                    {
                        xtype: 'button',
                        text: replaceLocale('삭제'),
                        ui: 'default-small',
                        listeners: {
                            click: function (btn) {
                                var grid = btn.up('window').down('#grid_Win01');
                                var store = grid.getStore();
                                var selectedRecords = [];

                                for (var i = 0; i < store.getCount(); i++) {
                                    var record = store.getAt(i);
                                    if (record.get('CHECK_FLAG')) {
                                        record.set('OPMAN_CODE', gUserId);
                                        record.set('IUD', 'D');
                                        selectedRecords.push(record);
                                    }
                                }
                                if (selectedRecords.length === 0) {
                                    Ext.Msg.alert('알림', '삭제할 항목을 선택해 주세요.');
                                    return;
                                }
                                Ext.MessageBox.show({
                                    title: '알림',
                                    msg: '등록된 평가항목을 삭제하시겠습니까?',
                                    buttons: Ext.Msg.YESNO,
                                    icon: Ext.MessageBox.WARNING,
                                    buttonText: {
                                        yes: '예(Y)',
                                        no: '아니요(N)',
                                    },
                                    fn: function (btn) {
                                        if (btn == 'yes') {
                                            store.sync({
                                                success: function () {
                                                    showToast('알림', '삭제하였습니다.');
                                                    store.reload();
                                                },
                                                failure: function () {
                                                    Ext.Msg.alert('알림', '평가항목을 삭제하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                                                    return;
                                                },
                                            });
                                        }
                                    },
                                });
                            },
                        },
                    },
                    {
                        xtype: 'button',
                        text: replaceLocale('닫기'),
                        ui: 'btnCls_other5',
                        listeners: {
                            click: function (btn) {
                                btn.up('window').close();
                            },
                        },
                    },
                ],
            },
        });
        win.show();

        var searchCustCode = win.down('#searchCustCode');
        var searchCustName = win.down('#searchCustName');

        searchCustCode.setValue(me.rRecord.get('CUSTOMER_CODE'));
        searchCustName.setValue(me.rRecord.get('CUSTOMER_NAME'));
    },

    onSetInspectContent: function (searchRecord) {
        var me = this;
        var grid = me.getView().down('#grid_02');
        var store = grid.getStore();
        store.add(searchRecord);
    },

    onDelete_grid03: function () {
        var me = this;
        var grid = me.getView().down('#grid_03');
        var store = me.getViewModel().getStore('gridStore_03');
        var selectedRecords = [];

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.get('CHECK_FLAG')) {
                selectedRecords.push(record);
            }
        }
        if (selectedRecords.length === 0) {
            showToast('알림', '삭제할 이력을 선택해 주세요.');
            return;
        }
        Ext.MessageBox.show({
            title: '알림',
            msg: '등록된 이력을 삭제하시겠습니까?',
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
                yes: '예(Y)',
                no: '아니요(N)',
            },
            fn: function (btn) {
                if (btn == 'yes') {
                    store.sync({
                        success: function () {
                            showToast('알림', '삭제하였습니다.');
                            me.onView();
                        },
                        failure: function () {
                            Ext.Msg.alert('알림', '이력을 삭제하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                            return;
                        },
                    });
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onView()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView: function () {
        var me = this;

        me.onView_01();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_01()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView_01: function () {
        var me = this;
        var grid = me.getView().down('#grid_01');
        var store = me.getViewModel().getStore('gridStore_01');

        var SEARCHCUST = me.getView().down('#searchCust').getValue();
        var SEARCHBUSSNO = me.getView().down('#searchBussNo').getValue();
        var BUSINESS_KIND1 = me.getView().down('#combo_01').getValue();
        var BUSINESS_KIND2 = me.getView().down('#combo_02').getValue();

        store.load({
            params: {
                SEARCHCUST: SEARCHCUST,
                SEARCHBUSSNO: SEARCHBUSSNO,
                BUSINESS_KIND1: BUSINESS_KIND1,
                BUSINESS_KIND2: BUSINESS_KIND2,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    grid.getSelectionModel().select(me.rSelect);
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_02()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView_03: function (Customer_Code) {
        var me = this;
        var grid = me.getView().down('#grid_03');
        var store = me.getViewModel().getStore('gridStore_03');

        var CUSTOMER_CODE = me.rRecord.get('CUSTOMER_CODE');

        store.load({
            params: {
                CUSTOMER_CODE: CUSTOMER_CODE,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },
});
