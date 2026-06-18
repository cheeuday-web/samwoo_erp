Ext.define("iPlusERP.view.CO.WCO200.WCO202Controller", {
    extend: "Ext.app.ViewController",
    alias: "controller.WCO202",

    rSelectRecord: false,
    rRecord: false,

    rSelect: 0,
    rCustomerCode: "",

    init: function () {
        this.control({
            WCO202: {
                boxready: "onBoxReady",
            },
            "WCO202 button": {
                click: this.onBtnClick,
            },
            "WCO202 #gridCustInfor": {
                select: "onSelect",
                // cellclick: 'onCellClick_CUSTOMER_CODE',
            },
            "WCO202 combo": {
                select: this.onComboChange,
            },
            "WCO202 #gridDocu": {
                cellclick: this.onCellClick,
            },
        });
    },

    onBoxReady: function () {
        var me = this;
    },

    onNew: function () {
        var me = this;

        me.rRecord = false;

        const form = me.getView().down("#formMain").getForm();
        form.reset();

        me.getViewModel().getStore("gridStoreAccount").removeAll();
        me.getViewModel().getStore("gridStoreAccount").clearData();

        me.getViewModel().getStore("storeInterLock").removeAll();
        me.getViewModel().getStore("storeInterLock").clearData();

        me.getViewModel().getStore("storeInterLockStatus").removeAll();
        me.getViewModel().getStore("storeInterLockStatus").clearData();

        me.getViewModel().getStore("gridStoreCustCharge").removeAll();
        me.getViewModel().getStore("gridStoreCustCharge").clearData();

        me.getViewModel().getStore("gridStoreDocu").removeAll();
        me.getViewModel().getStore("gridStoreDocu").clearData();

        me.getView().down("#btnCreateCustWarehouse").setDisabled(true);
    },

    onSelect: function (grid, record, index, eOpts) {
        var me = this;

        me.rSelectRecord = record;

        var nCustomerCode = record.get("CUSTOMER_CODE").trim();
        me.onAllCombo("A", record.get("BUSINESS_KIND1"), nCustomerCode);
        me.onAllCombo2("B", record.get("APP_METHOD1"), nCustomerCode);

        me.onViewCustMainInfo(); //거래처 세부정보 조회

        me.onViewCustCharge(nCustomerCode); //거래처 담당자조회
        me.onViewAccount(nCustomerCode); //계좌조회
        me.onViewDocuInfo(nCustomerCode); //첨부파일조회
        me.onView_InterLock(nCustomerCode); //인터락 조회
        me.onView_InterLockStatus(record); // 인터락 상태 조회
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onView()
     * 내용설명 : 조회(왼쪽 그리드)
     *-------------------------------------------------------------------------*/
    onView: function () {
        var me = this;

        var grid = me.getView().down("#gridCustInfor");
        const store = me.getViewModel().getStore("gridStoreCustInfor");

        store.load({
            params: {
                SEARCH_ITEM_NAME: me.getView().down("#txtSearchItemName").getValue(),
                DELETE_FLAG: me.getView().down("#cboSearchDeleteFlag").getValue(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    //          const findRecord = store.findRecord('CUSTOMER_CODE', me.rCustomerCode != '' ? me.rCustomerCode : me.rSelectRecord ? me.rSelectRecord.get('CUSTOMER_CODE') : '',0,false,false,true);
                    const findRecord = store.findRecord(
                        "CUSTOMER_CODE",
                        me.rCustomerCode != ""
                            ? me.rCustomerCode
                            : me.rSelectRecord
                              ? me.rSelectRecord.get("CUSTOMER_CODE")
                              : "",
                    );

                    if (findRecord) {
                        grid.setSelection(findRecord);
                        grid.getView().focusRow(findRecord, true);
                    }
                    if (findRecord) {
                        me.rSelect = store.indexOf(findRecord);
                    } else {
                        me.rSelect = 0;
                    }

                    grid.getView().refresh();
                    grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
                    grid.getSelectionModel().select(me.rSelect);
                    me.getView().down("#btnCreateCustWarehouse").setDisabled(false);
                    me.getView().getEl().unmask();

                    // if (findRecord) {
                    //   me.onViewAccount(findRecord.get('CUSTOMER_CODE')); //계좌정보 조회
                    //   me.onViewCustCharge(findRecord.get('CUSTOMER_CODE')); //거래처 담당자조회
                    // }

                    // if (me.rCustomerCode) {
                    //   me.onCellClick_CUSTOMER_CODE(grid, '', 1, me.rSelectRecord);
                    // }
                }
            },
        });
    },

    onView_InterLock: function (tCustomerCode) {
        var me = this;

        var store = this.getViewModel().getStore("storeInterLock");
        store.load({
            params: {
                CUSTOMER_CODE: tCustomerCode,
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onView_InterLockStatus: function (record) {
        var me = this;

        var store = this.getViewModel().getStore("storeInterLockStatus");
        store.load({
            params: {
                CUSTOMER_CODE: record.get("CUSTOMER_CODE").trim(),
            },
            callback: function (records, op, success) {
                if (success) {
                    me.onChkInterLock();
                }
            },
        });
    },

    onItemsTCO601: function (form) {
        var me = this;

        const record = form.getValues();

        record.IRU = "IU";
        record.OPMAN_CODE = gUserId;
        record.QMS_NAME = me.getView().down("#cboQMS_FLAG").getDisplayValue();
        record.OPMAN_CODE = gUserId;

        return record;
    },

    onItemsTCO601Del: function (form) {
        var me = this;

        const record = form.getValues();

        record.IRU = "D";
        record.OPMAN_CODE = gUserId;
        record.QMS_NAME = me.getView().down("#cboQMS_FLAG").getDisplayValue();
        record.OPMAN_CODE = gUserId;

        return record;
    },

    onReg: function () {
        var me = this;

        const form = me.getView().down("#formMain").getForm();

        if (!form.isValid()) {
            Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
            return;
        }

        // 그리드 유효성 체크!
        //		if (!me.onCheckTCO604()
        //				|| !me.onCheckTCO606()
        //				|| !me.onCheckTCO601H()) {
        //			return;
        //		}

        Ext.MessageBox.show({
            title: replaceLocale(TITLE_INFO),
            msg: replaceLocale(MESSAGE_REG_QUESTION),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            fn: function (msg) {
                if (msg == "yes") {
                    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

                    Ext.Ajax.request({
                        method: "POST",
                        url: Ext.manifest.api_url + "/com/CO/WCO200/WCO202_01_IUD",
                        params: {
                            TCO601VO: Ext.encode(me.onItemsTCO601(form)),
                            TCO604VO: Ext.encode(me.onItemsTCO604()),
                            TCO606VO: Ext.encode(me.onItemsTCO606()),
                            TCO601DVO: Ext.encode(me.onItemsTCO601D()),
                        },
                        success: function (response) {
                            var obj = response.responseText
                                ? Ext.JSON.decode(response.responseText)
                                : response.responseJson;
                            if (obj && obj.success == "false") {
                                me.getView().getEl().unmask();
                                Ext.MessageBox.show({
                                    title: TITLE_ERROR,
                                    msg: obj.message,
                                    icon: Ext.MessageBox.ERROR,
                                    buttons: Ext.Msg.OK,
                                });
                                return;
                            }
                            me.rCustomerCode = obj.CUSTOMER_CODE;
                            me.getView().down("#txtCustCD").setValue(obj.CUSTOMER_CODE);
                            showToast(TITLE_INFO, MESSAGE_REG);
                            me.onView();
                        },
                        failure: function () {
                            me.getView().getEl().unmask();
                        },
                    });
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtnClick()
     * 내용설명 : 행추가 삭제 버튼의 이벤트 처리
     *-------------------------------------------------------------------------*/
    onBtnClick: function (btn) {
        if (btn.name == "btnAdd01") {
            this.onBtnAdd01_Click(btn);
        } else if (btn.name == "btnDelete01") {
            this.onBtnDelete01_Click(btn);
        } else if (btn.name == "btnAdd02") {
            this.onBtnAdd02_Click(btn);
        } else if (btn.name == "btnDelete02") {
            this.onBtnDelete02_Click(btn);
        } else if (btn.itemId == "btnInterLock") {
            this.onBtnInterLock(btn);
        } else if (btn.itemId == "btnCreateCustWarehouse") {
            this.onbtnCreateCustWarehouse(btn);
        }
    },

    onDelete: function () {
        var me = this;

        if (!me.rRecord) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_NO_COUNT_GRID));
            return;
        }

        var form = me.getView().down("#formMain").getForm(),
            values = form.getFieldValues();

        Ext.MessageBox.show({
            title: "알림",
            msg:
                '거래처를 삭제하시겠습니까? <br><i class="fa fa-file-o" aria-hidden="true" style="padding:10px 0 0 0;font-size:14px;"></i>&nbsp' +
                values.CUSTOMER_NAME,
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            fn: function (btn) {
                if (btn == "yes") {
                    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

                    Ext.Ajax.request({
                        method: "POST",
                        url: Ext.manifest.api_url + "/com/CO/WCO200/WCO202_01_IUD",
                        params: {
                            TCO601VO: Ext.encode(me.onItemsTCO601Del(form)),
                        },
                        success: function (response) {
                            me.getView().getEl().unmask();

                            var obj = response.responseText
                                ? Ext.JSON.decode(response.responseText)
                                : response.responseJson;
                            if (obj && obj.success == "false") {
                                Ext.MessageBox.show({
                                    title: TITLE_ERROR,
                                    msg: obj.message,
                                    icon: Ext.MessageBox.ERROR,
                                    buttons: Ext.Msg.OK,
                                });
                                return;
                            }

                            me.onNew();
                            me.onView();
                        },
                        failure: function () {
                            me.getView().getEl().unmask();
                        },
                    });
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onComboChange()
     * 내용설명 : 콤보체인지
     *-------------------------------------------------------------------------*/
    onComboChange: function (combo, record) {
        var me = this;

        switch (combo.name) {
            case "BUSINESS_KIND1":
                me.getView().down("#cboBUSINESS_KIND2").setValue([]);
                me.onSetBus2Combo("A", combo.getValue());
                break;
            case "APP_METHOD1":
                me.getView().down("#cboAPP_METHOD2").setValue([]);
                me.onSetMethod2Combo("B", combo.getValue());
                break;
            case "INTER_LOCK_GBN_CODE": {
                // 등록업무
                me.onChkInterLock(combo);
                break;
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetBus2Combo()
     * 내용설명 : 거래처소분류 combo 셋팅
     *-------------------------------------------------------------------------*/
    onSetBus2Combo: function (gbn, kind_code1) {
        var me = this;
        var store = this.getViewModel().getStore("cboStore_BUSINESS_KIND2");
        store.load({
            params: {
                GBN: gbn,
                KIND_CODE1: kind_code1,
            },
            callback: function (records, operation, success) {
                if (success) {
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetMethod2Combo()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onSetMethod2Combo: function (gbn, kind_code1) {
        var me = this;
        var store = this.getViewModel().getStore("cboStore_APPMETHOD2");
        store.load({
            params: {
                GBN: gbn,
                KIND_CODE1: kind_code1,
            },
            callback: function (records, operation, success) {
                if (success) {
                }
            },
        });
    },

    onAllCombo: function (gbn, code, nCustomerCode) {
        var me = this;

        var store = this.getViewModel().getStore("cboStore_BUSINESS_KIND2");

        store.load({
            params: {
                GBN: gbn,
                KIND_CODE1: code,
            },
            callback: function (records, operation, success) {
                if (success) {
                    me.onViewCustMainInfo();
                }
            },
        });
    },
    onAllCombo2: function (gbn, code, nCustomerCode) {
        var me = this;

        var store = this.getViewModel().getStore("cboStore_APPMETHOD2");

        store.load({
            params: {
                GBN: gbn,
                KIND_CODE1: code,
            },
            callback: function (records, operation, success) {
                if (success) {
                    me.onViewCustMainInfo();
                }
            },
        });
    },

    onCellClick_CUSTOMER_CODE: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

        if (dataIndex == "CUSTOMER_CODE") {
            me.rSelectRecord = record;
            var nCustomerCode = record.get("CUSTOMER_CODE").trim();
            me.onAllCombo("A", record.get("BUSINESS_KIND1"), nCustomerCode);
            me.onAllCombo2("B", record.get("APP_METHOD1"), nCustomerCode);

            me.onViewCustMainInfo(); //거래처 세부정보 조회

            me.onViewCustCharge(nCustomerCode); //거래처 담당자조회
            me.onViewAccount(nCustomerCode); //계좌조회
            me.onViewDocuInfo(nCustomerCode); //첨부파일조회
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onViewCustMainInfo()
     * 내용설명 : 거래처 세부정보 조회
     *-------------------------------------------------------------------------*/
    onViewCustMainInfo: function () {
        var me = this;

        const store = this.getViewModel().getStore("formStoreCustMain");
        store.load({
            params: {
                CUSTOMER_CODE: me.rSelectRecord.get("CUSTOMER_CODE"),
            },
            callback: function (records, operation, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    me.rRecord = store.getAt(0);
                    me.getView().down("#btnCreateCustWarehouse").setDisabled(false);
                    const form = me.getView().down("#formMain");
                    form.getForm().reset();
                    form.getForm().loadRecord(me.rRecord);
                }
            },
        });
    },

    onOpenDocu: function (grid, rowIndex, colIndex) {
        var me = this;

        grid.getSelectionModel().select(rowIndex);
        var sm = grid.getSelectionModel().getSelection()[0];

        var win;
        if (!win) {
            win = Ext.create("iPlusERP.view.common.window.FrmSY109_Window");
            win.getController().onSetView_06(this, sm.get("CUSTOMER_CODE").trim(), "", sm.get("DOCU_CODE").trim());
        }
        win.show();
    },

    onDelDocu: function (grid, rowIndex, colIndex) {
        var me = this;

        grid.getSelectionModel().select(rowIndex);
        var sm = grid.getSelectionModel().getSelection()[0];
        var store = grid.getStore();

        if (sm) {
            Ext.MessageBox.show({
                title: "알림",
                msg:
                    '이 파일을 삭제하시겠습니까? <br><i class="fa fa-file-o" aria-hidden="true" style="padding:10px 0 0 0;font-size:14px;"></i>&nbsp' +
                    sm.get("DOCU_NAME"),
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.WARNING,
                fn: function (btn) {
                    if (btn == "yes") {
                        sm.set("OPMAN_CODE", gUserId);
                        sm.set("IUD", "D");
                        store.remove(sm);

                        store.sync({
                            success: function () {
                                showToast("알림", "삭제 하였습니다.");
                                me.onViewDocuInfo();
                            },
                            callback: function () {},
                        });
                    }
                },
            });
        }
    },

    onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        var dataIndex = view.getGridColumns()[cellIndex].dataIndex;
        if (dataIndex == "DOCU_NAME") {
            var DOCU_CODE = record.get("DOCU_CODE").trim();
            var DOCU_NAME = record.get("DOCU_NAME").trim();

            var url =
                Ext.manifest.api_url +
                "/com/etc/jvFileDownload2?FileCode=" +
                DOCU_CODE +
                "&FileName=" +
                encodeURIComponent(DOCU_NAME) +
                "&GubunCode=01";

            me.onInsertTCO601H_02(view, record, url); // 열람이력
        }
    },

    onInsertTCO601H_02: function (view, record, url) {
        var me = this;

        var store = view.getStore();

        var myObj = {
            CUSTOMER_CODE: record.get("CUSTOMER_CODE").trim(),
            DOCU_CODE: record.get("DOCU_CODE").trim(),
            VIEW_SEQ: 0,
            EMPLOYEE_NO: gUserId,
            VIEW_TIME: Ext.util.Format.date(getServerDateSync(), "YmdHis"),
            VIEW_FLAG: "2",
            JIKWI_NAME: gLevelName,
            OPMAN_CODE: gUserId,
            IUD: "IU",
        };

        Ext.Ajax.request({
            url: Ext.manifest.api_url + "/com/CO/WCO200/jvWCO202_06_IUD2",
            method: "POST",
            async: false,
            params: {
                data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
                window.open(url, "_self");
                store.reload();
            },
            failure: function () {
                Ext.Msg.alert(
                    "알림",
                    "열람이력을 저장하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.",
                );
                return;
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onViewCustCharge()
     * 내용설명 : 거래처별 담당자를 조회하는 함수
     *-------------------------------------------------------------------------*/
    onViewCustCharge: function (tCustomerCode) {
        var me = this;

        var grdCustCharge = this.getView().lookup("grdCustCharge");
        var storeCustCharge = this.getViewModel().getStore("gridStoreCustCharge");
        storeCustCharge.load({
            params: {
                CUSTOMER_CODE: tCustomerCode,
            },
            callback: function (records, operation, success) {
                if (success) {
                    //					grdCustCharge.setStore(storeCustCharge);
                    //					grdCustCharge.getSelectionModel().select(0);
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onViewAccount()
     * 내용설명 : 거래처별 계좌정보를 조회하는 함수
     *-------------------------------------------------------------------------*/
    onViewAccount: function (tCustomerCode) {
        var me = this;

        var grdCustCharge = this.getView().lookup("gridAccount");
        var storeCustCharge = this.getViewModel().getStore("gridStoreAccount");
        storeCustCharge.load({
            params: {
                CUSTOMER_CODE: tCustomerCode,
            },
            callback: function (records, operation, success) {
                if (success) {
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onViewDocuInfo()
     * 내용설명 : 첨부파일조회
     *-------------------------------------------------------------------------*/
    onViewDocuInfo: function (tCustomerCode) {
        var me = this;

        var grdCustCharge = this.getView().lookup("gridStoreDocu");
        var storeCustCharge = this.getViewModel().getStore("gridStoreDocu");
        storeCustCharge.load({
            params: {
                CUSTOMER_CODE: me.rSelectRecord ? me.rSelectRecord.get("CUSTOMER_CODE") : "",
                EMP_CODE: gUserId,
            },
            callback: function (records, operation, success) {
                if (success) {
                }
            },
        });
    },

    onCheckTCO604: function () {
        var me = this;

        let isThere = true;

        const grid = me.getView().down("#gridAccount");
        const store = me.getViewModel().getStore("gridStoreAccount");

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (!record.get("BANK_CODE")) {
                onCellEditFocusAlert(i, "BANK_CODE", grid);
                return;
            }

            if (!record.get("ACCOUNT_NAME")) {
                onCellEditFocusAlert(i, "ACCOUNT_NAME", grid);
                return;
            }
        }

        return isThere;
    },

    onCheckTCO606: function () {
        var me = this;

        let isThere = true;

        const grid = me.getView().down("#gridCustCharge");
        const store = me.getViewModel().getStore("gridStoreCustCharge");

        // var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        // var removedRecords = store.getRemovedRecords(); //삭제여부 확인
        // if(modifiedRecords.length == 0 && removedRecords.length == 0){
        // 	Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
        // 	return;
        // }

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            // if (!record.get('ACCOUNT_NAME')) {
            // 	onCellEditFocusAlert(i,'ACCOUNT_NAME', grid);
            // 	return;
            // }
        }

        return isThere;
    },

    onCheckTCO601H: function () {
        var me = this;

        let isThere = true;

        const grid = me.getView().down("#gridDocu");
        const store = me.getViewModel().getStore("gridStoreDocu");

        // var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        // var removedRecords = store.getRemovedRecords(); //삭제여부 확인
        // if(modifiedRecords.length == 0 && removedRecords.length == 0){
        // 	Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
        // 	return;
        // }

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            // if (!record.get('ACCOUNT_NAME')) {
            // 	onCellEditFocusAlert(i,'ACCOUNT_NAME', grid);
            // 	return;
            // }
        }

        return isThere;
    },
    //계좌정보
    onItemsTCO604: function () {
        var me = this;

        let items = [];

        const store = me.getViewModel().getStore("gridStoreAccount");
        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.dirty) {
                record.set("SEQ", record.get("SEQ") != null ? record.get("SEQ") : 0);
                record.set("OPMAN_CODE", gUserId);
                record.set("IUD", "IU");

                items.push(record.data);
            }
        }
        return items;
    },

    onItemsTCO606: function () {
        var me = this;

        let items = [];

        const store = me.getViewModel().getStore("gridStoreCustCharge");
        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.dirty) {
                record.set("SEQ", record.get("SEQ") != null ? record.get("SEQ") : 0);
                record.set("OPMAN_CODE", gUserId);
                record.set("IUD", "IU");
                items.push(record.data);
            }
        }
        return items;
    },

    onItemsTCO601D: function () {
        var me = this;

        let items = [];

        const store = me.getViewModel().getStore("gridStoreDocu");
        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);
            if (record.dirty) {
                items.push(record.data);
            }
        }
        return items;
    },

    onSetMove_WCO202: function () {
        var me = this;
    },

    onRendererCboBank: function (value, meta, record) {
        var me = this;

        var store = me.getViewModel().getStore("cbogridStore_BANK_CODE");

        if (value) {
            var record = store.findRecord("CODE_ID", value);

            if (record) {
                return record.get("CODE_NAME");
            }
        }
    },

    uploadFile: function (field) {
        var me = this;

        if (!me.rRecord || me.getView().down("#txtCustCD").getValue() == "") {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale("거래처 등록후 첨부문서 등록이 가능합니다."));
            return;
        }

        me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

        const formFile = field.up("form");
        let params = "?SYS_ID=" + gSysId + "&OPMAN_CODE=" + gUserId + "&IUD=IU" + "&GUBUN_CODE=01";
        formFile.submit({
            url: Ext.manifest.api_url + "/com/etc/jvFileUpload3" + params,
            success: function (fp, response) {
                var obj = response.response.responseText
                    ? Ext.JSON.decode(response.response.responseText)
                    : response.result;
                if (!obj.success || obj.success == "false") {
                    me.getView().getEl().unmask();
                    Ext.MessageBox.show({
                        title: replaceLocale("에러"),
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK,
                    });
                    return;
                }

                field.fileInputEl.set({ multiple: "multiple" });
                me.onSaveDocu(obj.data);
            },
            failure: function (fp, res) {
                me.getView().getEl().unmask();
                // Ext.Msg.alert(replaceLocale('알림'), replaceLocale('파일 업로드중에 문제가 발생했습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
            },
        });
    },

    onSaveDocu: function (items) {
        var me = this;

        for (var i = 0; i < items.length; i++) {
            items[i].CUSTOMER_CODE = me.getView().down("#txtCustCD").getValue();
        }

        Ext.Ajax.request({
            method: "POST",
            url: Ext.manifest.api_url + "/com/CO/WCO200/jvWCO202_06_IUD",
            params: {
                TCO601D: Ext.encode(items),
            },
            success: function (response) {
                me.getView().getEl().unmask();

                var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                if (obj && obj.success == "false") {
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
                me.onViewDocuInfo();
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    onRenderercomboCHARGE_GBN: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore("cbogridStore_CHARGE_GBN");
        var record = store.findRecord("CODE_ID2", value);
        if (record) {
            value = record.get("CODE_NAME_FULL");
        }

        if (value == null || value == "null") {
            value = "";
        }
        return value;
    },

    onKeyUp: function (field, event) {
        var me = this;

        if (event.getKey() == event.ENTER) {
            me.onView();
        }
    },

    onbtnCreateCustWarehouse: function (btn) {
        var me = this;
        var form = me.getView().down("#formMain").getForm();
        var record = {
            WAREHOUSE_CODE: form.findField("CUSTOMER_CODE").getValue(),
            WAREHOUSE_NAME: form.findField("CUSTOMER_NAME").getValue(),
        };
        Ext.MessageBox.show({
            title: replaceLocale(TITLE_INFO),
            msg: replaceLocale("고객창고를 생성하시겠습니까?"),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            fn: function (msg) {
                if (msg == "yes") {
                    me.getView().getEl().mask(replaceLocale("고객창고 생성중..."));
                    Ext.Ajax.request({
                        method: "POST",
                        url: Ext.manifest.api_url + "/com/CO/WCO200/WCO202_CUST_WAREHOUSE_IUD",
                        params: {
                            data: Ext.util.JSON.encode(record),
                        },
                        success: function (response) {
                            var obj = response.responseText
                                ? Ext.JSON.decode(response.responseText)
                                : response.responseJson;
                            if (obj && obj.success == "false") {
                                me.getView().getEl().unmask();
                                Ext.MessageBox.show({
                                    title: TITLE_ERROR,
                                    msg: obj.message,
                                    icon: Ext.MessageBox.ERROR,
                                    buttons: Ext.Msg.OK,
                                });
                                return;
                            }
                            // me.rCustomerCode = obj.CUSTOMER_CODE;
                            // me.getView().down("#txtCustCD").setValue(obj.CUSTOMER_CODE);
                            me.getView().getEl().unmask();
                            showToast(TITLE_INFO, "고객창고를 생성하였습니다.");
                            // me.onView();
                        },
                        failure: function () {
                            me.getView().getEl().unmask();
                        },
                    });
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtnInterLock()
     * 내용설명 : InterLock실행
     *-------------------------------------------------------------------------*/
    onBtnInterLock: function (btn) {
        var me = this;

        var strCustomerCode = me.getView().down("#txtCustCD").getValue();
        if (!strCustomerCode) {
            return;
        }

        var grid = btn.up("grid");
        var store = grid.getStore();

        if (!me.getView().down("#cbo_INTER_LOCK_GBN_CODE").validate()) {
            return;
        }

        if (!me.getView().down("#df_INTER_LOCK_APPLY_DATE").validate()) {
            return;
        }

        if (!me.getView().down("#tf_INTER_LOCK_CNT").validate()) {
            return;
        }

        var record = {
            CUSTOMER_CODE: strCustomerCode,
            INTER_LOCK_GBN_CODE: me.getView().down("#cbo_INTER_LOCK_GBN_CODE").getValue(),
            INTER_LOCK_SEQ: 0,
            INTER_LOCK_FLAG: me.getView().down("segmentedbutton").getValue() == 0 ? "1" : "0",
            INTER_LOCK_FLAG_NAME: me.getView().down("segmentedbutton").getValue() == 0 ? "설정" : "해제",
            INTER_LOCK_APPLY_TIME:
                Ext.util.Format.date(me.getView().down("#df_INTER_LOCK_APPLY_DATE").getValue(), "Ymd") +
                me.getView().down("#df_INTER_LOCK_APPLY_TIME").getValue(),
            INTER_LOCK_CNT: me.getView().down("#tf_INTER_LOCK_CNT").getValue(),
            REG_MAN_CODE: gUserId,
            REG_MAN_NAME: gBaseName,
            REG_TIME: Ext.util.Format.date(getServerDateSync(), "YmdHi"),
            OPMAN_CODE: gUserId,
            IUD: "IU",
        };
        store.insert(0, record);
        store.sync({
            success: function () {
                showToast("알림", "Inter-Lock을 실행 하였습니다.");
                me.onView();
            },
            callback: function () {},
        });
    },
    onRenderer_INTER_LOCK_GBN_CODE: function (value) {
        var me = this;

        var store = this.getViewModel().getStore("cboStore_INTER_LOCK_GBN_CODE");
        if (value) {
            var record = store.findRecord("CODE_ID2", value);
            if (record) {
                return record.get("CODE_NAME_FULL");
            }
        }
    },

    //interlock segmented button check
    onChkInterLock: function (combo) {
        var me = this;

        me.getView().down("#segBtn01").setDisabled(false);
        me.getView().down("#segBtn02").setDisabled(true);
        me.getView().down("segmentedbutton").setValue(0);

        me.getView().down("#tf_INTER_LOCK_CNT").setValue("");

        me.onChkInterLockFlag(me.getView().down("#cbo_INTER_LOCK_GBN_CODE").getValue());
    },

    onChkInterLockFlag: function (gubun) {
        var me = this;

        var store = this.getViewModel().getStore("storeInterLockStatus");
        store.each(function (record) {
            if (record.get("INTER_LOCK_GBN_CODE") == gubun) {
                if (record.get("INTER_LOCK_FLAG") == "0") {
                    me.getView().down("#segBtn01").setDisabled(false);
                    me.getView().down("#segBtn02").setDisabled(true);
                } else if (record.get("INTER_LOCK_FLAG") == "1") {
                    me.getView().down("#segBtn01").setDisabled(true);
                    me.getView().down("#segBtn02").setDisabled(false);
                }
                me.getView()
                    .down("segmentedbutton")
                    .setValue(Number(record.get("INTER_LOCK_FLAG")) == 0 ? 0 : 1);
            }
        });
    },

    /*-------------------------------------------------------------------------
     * 사업자번호 자동 포맷팅 (keyup 이벤트)
     * 입력된 숫자를 자동으로 하이픈을 붙인 형식으로 변환
     * 예: 12345678901 → 123-45-67890
     *-------------------------------------------------------------------------*/
    onBusinessNoKeyUp: function (field, e) {
        var value = field.getValue();

        // 숫자만 추출
        var numOnly = value.replace(/[^0-9]/g, "");

        // 11자 이상이면 잘라내기
        if (numOnly.length > 11) {
            numOnly = numOnly.substring(0, 11);
        }

        // 포맷팅 적용
        var formatted = this.formatBusinessNo(numOnly);

        // 포맷팅된 값으로 필드 업데이트
        if (formatted !== value) {
            field.setValue(formatted);
        }
    },

    /*-------------------------------------------------------------------------
     * 사업자번호 포맷팅 함수
     * 숫자를 "###-##-#####" 형식으로 변환
     * 예: 12345678901 → 123-45-67890
     *-------------------------------------------------------------------------*/
    formatBusinessNo: function (value) {
        if (!value) return "";

        // 숫자만 추출
        var numOnly = value.replace(/[^0-9]/g, "");

        // 10자리 미만이면 그대로 반환
        if (numOnly.length < 10) {
            return numOnly;
        }

        // 10자리면 포맷팅 적용
        return numOnly.substring(0, 3) + "-" + numOnly.substring(3, 5) + "-" + numOnly.substring(5, 10);
    },

    /*-------------------------------------------------------------------------
     * 사업자번호 유효성 검사 (형식 검사)
     * 대한민국 사업자번호 체크 디지트 검증
     * 참고: https://github.com/aiden-park/korean-business-number-validator
     *-------------------------------------------------------------------------*/
    validateBusinessNo: function (value) {
        if (!value) return false;

        // 포맷팅 제거 (숫자만 추출)
        var numOnly = value.replace(/[^0-9]/g, "");

        // 10자리여야 함 (하이픈 제거 후)
        if (numOnly.length !== 10) {
            return false;
        }

        // 체크 디지트 검증 알고리즘
        var checkSum = 0;
        var checkFactors = [1, 3, 7, 1, 3, 7, 1, 3, 5];
        var businessNoArray = numOnly.split("");

        for (var i = 0; i < 9; i++) {
            checkSum += parseInt(businessNoArray[i]) * checkFactors[i];
        }

        var checkDigit = (10 - (checkSum % 10)) % 10;
        var lastDigit = parseInt(businessNoArray[9]);

        return checkDigit === lastDigit;
    },
});
