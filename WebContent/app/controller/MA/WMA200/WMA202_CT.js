Ext.define("iPlusERP.controller.MA.WMA200.WMA202_CT", {
    extend: "Ext.app.ViewController",
    alias: "controller.WMA202_CT",
    rSelect: 0,
    rSelect_01: false,
    isThere: true,
    NAMES: [],
    SIZES: [],
    TYPES: [],
    arrayDocu: "",

    init: function () {
        this.control({
            WMA202_VW: {
                //					show : this.initForm
            },
            "WMA202_VW #OrderMainList": {
                select: this.onSelect,
            },
            "WMA202_VW #grid_03": {
                select: this.onSelect_01,
            },
            "WMA202_VW #OrderDetailList": {
                edit: this.onEdit,
                beforeedit: this.onBeforeEdit,
            },
            "WMA202_VW checkcolumn": {
                beforecheckchange: this.onbeforecheckchange,
            },
            "WMA202_VW textfield ": {
                keyup: this.onKeyUp,
            },
            "WMA202_VW button": {
                click: "onBtnClick",
            },
            "WMA202_VW combo": {
                select: this.onSelect_Combo,
            },
            "WMA202_VW #grid_Docu": {
                cellclick: this.onCellClick,
            },
            "WMA202_VW form combo": {
                change: this.onChange_tf,
                select: this.onSelect_Combo,
            },
            "WMA202_VW #regOrderDate": {
                select: this.onSelect_Combo,
            },
        });

        //		onSetCommonCombo(this, 'storeCombo_Plant', '132'); // 사업장

        this.onInit();
    },
    onInit: function () {
        var me = this;

        me.onSetCbo_Settle();
        me.onSetCbo_VatFlag();
        me.onSetCbo_VatGbn();
        me.onSet_cboStore_OrderGBN(); // 발주구분
        me.onSet_GridStore_OrderGBN(); //그리드 발주구분
        me.getView().down("#regOrderDate").setValue(getServerDateSync());
        me.getView().down("#regOpmanName").setValue(gBaseName); // 요청자 본인으로 초기화
        me.getView().down("#regOpmanCode").setValue(gUserId); // 요청자 본인으로 초기화
        me.getView().down("#regDeptName").setValue(gDeptName); // 요청부서 본인부서 초기화
        me.getView().down("#regDeptCode").setValue(gDeptCode); // 요청부서 본인부서 초기화
        me.getView().down("#regOrderDate").setValue(getServerDateSync()); //요청납기일 당일세팅

        me.getView().down("#WMA202_tfVendor").setValue("");
        me.getView().down("#WMA202_tfVendor_Addr").setValue("");

        me.getView().down("#cbo_Plant").setValue("");
        me.onSetCombo_MaterialFlag(); //품목계정
        this.onSetCombo_Currency(); // 외화통화
        this.onSet_BeginValue();
        // grid_03 비활성화
        me.getView().down("#grid_03").setDisabled(true);
    },
    onSet_cboStore_OrderGBN: function () {
        //발주구분
        var me = this;

        var store = this.getViewModel().getStore("cboStore_OrderGBN");
        store.load({
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },
    onSet_BeginValue: function () {
        var me = this;

        var form = me.getView().down("#form_Main");
        console.log("onSet_BeginValue");

        // 폼의 최초 세팅값을 다시 설정함.
        var fields = form.getForm().getFields().items;
        Ext.each(fields, function (field) {
            field.beginValue = field.originalValue;
            field.dirtyCls = "fieldDirtyCls01";
        });

        // me.getView().down("#cbo_Plant").setValue(gPlantCode);
        me.getView().down("#cbo_Plant").setValue("");
    },

    onNew: function () {
        var me = this;
        // 폼의 최초 세팅값을 다시 설정함.
        var form = me.getView().down("#form_Main");

        // 폼의 최초 세팅값을 다시 설정함.
        var fields = form.getForm().getFields().items;
        Ext.each(fields, function (field) {
            field.originalValue = field.beginValue;
        });

        //		me.getView().down('#form_Main').reset(); // 세부정보 폼 초기화
        form.reset(); // 세부정보 폼 초기화

        me.getView().down("#OrderDetailList").getStore().removeAll(); // 세부내역 초기화
        me.getView().down("#OrderDetailList").getStore().clearData(); // 데이터 삭제

        //		me.getView().down('#regOrderNo').setValue('');	//발주번호
        //		me.getView().down('#combo_vat_flag').setValue(1);
        //		me.getView().down('#combo_vat_gbn').setValue(0);
        //		me.getView().down('#combo_01').setValue('002');
        //		me.getView().down('#OrderDetailList').getStore().removeAll(); // 세부내역 초기화
        //		me.getView().down('#regOpmanName').setValue(gBaseName); // 요청자 본인으로 초기화
        //		me.getView().down('#regOpmanCode').setValue(gUserId); // 요청자 본인으로 초기화
        //		me.getView().down('#regDeptName').setValue(gDeptName); // 요청부서 본인부서 초기화
        //		me.getView().down('#regDeptCode').setValue(gDeptCode); // 요청부서 본인부서 초기화
        //		me.getView().down('#regOrderDate').setValue(getServerDateSync()); //요청납기일 당일세팅
        //		me.getView().down('#cboCurrency').setValue('');
        //		me.getView().down('#nf_CURRENCY_RATE').setValue(0);

        //ReadOnly false 처리
        me.getView().down("#regOrderDate").setReadOnly(false); //발주일
        me.getView().down("#regCustName").setReadOnly(false); //구매처
        me.getView().down("#regWareHouseName").setReadOnly(false); //구매처
        me.getView().down("#txtUseName").setReadOnly(false); //구매처
        me.getView().down("#cboImport").setReadOnly(false); //구매처
        me.getView().down("#cboStatus").setReadOnly(false); //구매처
        me.getView().down("#combo_01").setReadOnly(false); //구매처
        me.getView().down("#WMA202_tfVendor_Addr").setReadOnly(false); //구매처
        me.getView().down("#WMA202_tfVendor").setReadOnly(false);
        me.getView().down("#WMA202_tfVendor").setValue("");
        me.getView().down("#WMA202_tfVendor_Addr").setValue("");
        me.getView().down("#cboCurrency").setReadOnly(false);
        me.getView().down("#nf_CURRENCY_RATE").setReadOnly(false);
        me.getView().down("#combo_vat_flag").setReadOnly(false); //부가세구분
        me.getView().down("#combo_vat_gbn").setReadOnly(false); //부가세여부
        me.getView().down("#cboOrderGbn").setReadOnly(false); //발주구분

        // grid_03 비활성화
        me.getView().down("#grid_03").setDisabled(true);
        //첫번째 탭을 활성화한다.
        me.getView().down("tabpanel").setActiveTab(0);
    },
    onChange_tf: function (field, value) {
        var me = this;

        switch (field.name) {
            case "CURRENCY_CODE": {
                //				if (value && value.length > 0) {
                //					field.getTrigger('clear').show();
                //				} else {
                //					field.getTrigger('clear').hide();
                //				}

                me.getView().down("#df_Currency").setHidden(!value);
                break;
            }
        }
    },

    onSelect_Combo: function (field) {
        var me = this;
        console.log(field.name);
        switch (field.name) {
            case "ORDER_DATE": {
                // 발주일
                var form = field.up("form").getForm();

                if (form.findField("CURRENCY_CODE").getValue()) {
                    me.onGetCurrencyRate(form);
                }

                form.findField("VAT_GBN").setValue(1); // 포함, 미포함
                form.findField("TAX_FLAG").setValue(2); // 과세, 면세, 영세

                var grid = me.getView().down("#OrderDetailList");
                var store = grid.getStore();

                store.each(function (record) {
                    record.set("VAT_DGBN", form.findField("VAT_GBN").getValue()); // 부가세여부
                    record.set("VAT_DFLAG", form.findField("TAX_FLAG").getValue()); // 부가세구분
                });
                break;
            }
            case "CURRENCY_CODE": {
                var form = field.up("form").getForm();

                if (field.getValue()) {
                    me.onGetCurrencyRate(form, field.getDisplayValue());

                    form.findField("VAT_GBN").setValue("1"); // 포함, 미포함(v)
                    form.findField("TAX_FLAG").setValue("2"); // 과세, 면세, 영세(v)
                    form.findField("IMPORT_FLAG").setValue("1");

                    var grid = me.getView().down("#OrderDetailList");
                    var store = grid.getStore();

                    store.each(function (record) {
                        record.set("VAT_DFLAG", "2");
                        record.set("VAT_DGBN", "1");

                        record.set("ORDER_UPRICE", 0);
                        record.set("ORDER_AMOUNT", 0);
                        record.set("ORDER_VAT_AMT", 0);
                        record.set("ORDER_FUPRICE", 0);
                        record.set("ORDER_FAMT", 0);
                    });
                }

                break;
            }
            case "VAT_GBN":
            case "TAX_FLAG": {
                var form = field.up("form").getForm();
                values = form.getFieldValues();

                var grid = me.getView().down("#OrderDetailList");
                var store = grid.getStore();

                store.each(function (record) {
                    record.set("VAT_DFLAG", values.TAX_FLAG);
                    record.set("VAT_DGBN", values.VAT_GBN_01);

                    if (record.get("VAT_DFLAG") == "1") {
                        //과세

                        if (record.get("VAT_DGBN") == "0") {
                            //포함

                            var tot_amt = record.get("UNIT_QTY") * record.get("ORDER_UPRICE");
                            var order_vat = tot_amt - tot_amt / 1.1;
                            var order_amt = tot_amt - order_vat;

                            record.set("ORDER_AMOUNT", order_amt);
                            record.set("ORDER_VAT_AMT", order_vat);
                        } else if (record.get("VAT_DGBN") == "1") {
                            //미포함

                            var tot_amt = record.get("UNIT_QTY") * record.get("ORDER_UPRICE");
                            var order_vat = tot_amt * 0.1;
                            var order_amt = tot_amt;

                            record.set("ORDER_AMOUNT", order_amt);
                            record.set("ORDER_VAT_AMT", order_vat);
                        }
                    } else {
                        //영세 또는 면세

                        var tot_amt = record.get("UNIT_QTY") * record.get("ORDER_UPRICE");
                        var order_vat = tot_amt * 0.1;
                        var order_amt = tot_amt;

                        record.set("ORDER_AMOUNT", order_amt);
                        record.set("ORDER_VAT_AMT", 0);
                    }
                });
                break;
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onbeforecheckchange()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
        var me = this;

        var grid = checkcolumn.view;
        var store = grid.getStore();
        var record = store.getAt(rowIndex);

        grid.getSelectionModel().select(rowIndex);

        if (Number(record.get("FAKE_INPUT_QTY")) > 0) {
            showToast("알림", "가입고처리된 품목은 수정이 불가능합니다.");
            return false;
        } else {
            if (checkcolumn.dataIndex == "INSPECTFLAG") {
                record.set("INSPECTFLAG", checked);
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onBeforeEdit()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onBeforeEdit: function (editor, context, eOpts) {
        var me = this;

        var grid = me.getView().down("#OrderDetailList");
        var sm = grid.getSelectionModel().getSelection()[0];

        var vCurrency = me.getView().down("#cboCurrency").getValue();
        console.log("****onBeforeEdit****");
        if (Number(sm.get("FAKE_INPUT_QTY")) > 0) {
            showToast("알림", "가입고처리된 품목은 수정이 불가능합니다.");
            return false;
        } else {
            // if (context.field == "ORDER_QTY" || context.field == "ORDER_UPRICE") {
            //   var qty = context.record.get("ORDER_QTY");
            //   var uprice = context.record.get("ORDER_UPRICE");
            //   context.record.set("ORDER_AMOUNT", qty * uprice);
            // }
        }

        if (vCurrency) {
            if (me.getView().down("#nf_CURRENCY_RATE").getValue() == 0) {
                Ext.Msg.alert("알림", "환율을 입력하세요.");
                return false;
            }

            if (
                context.field == "ORDER_UPRICE" ||
                context.field == "ORDER_AMOUNT" ||
                context.field == "ORDER_VAT_AMT"
            ) {
                return false;
            }
        } else {
            if (context.field == "ORDER_FUPRICE" || context.field == "ORDER_FAMT") {
                return false;
            }
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onKeyUp()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onKeyUp: function (field, event, eOpts) {
        var me = this;

        if (event.getKey() == event.ENTER) {
            switch (field.itemId) {
                case "regCustName":
                    var win;
                    if (!win) {
                        win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
                        win.getController().pParam1 = field.getValue();
                        win.getController().pParam2 = "";
                        //						win.down('#tf_Search').setValue( field.getValue() );
                        win.getController().onView();
                    }
                    win.show();

                    break;
                case "regWareHouseName":
                    var win;
                    if (!win) {
                        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field;
                        win.getController().pSingleFlag = "1";
                        win.getController().pParam1 = field.getValue();
                        win.getController().pParam2 = "";
                        win.down("#panel_BtnAll").setHidden(true);
                        win.down("#grid_02").setHidden(true);
                        win.getController().onStoreCombo_02();
                    }
                    win.show();

                    break;
            }
        }
    },

    onSetCombo_Currency: function () {
        var me = this;

        var store = me.getViewModel().getStore("storeCombo_Currency");
        store.load({
            params: {
                CUR_FLAG: "1",
            },
        });
    },

    //	onSetCbo_Currency: function() {
    //		var me = this;
    //
    //		var store = this.getViewModel().getStore('cboStore_Currency');
    //		store.load({
    //			params: {
    //				FACTORY_CODE : gFactoryCode
    //			},
    //			callback: function(records, operation, success) {
    //				if (success) {
    //					me.getView().down('#regCurrencyCode').setStore(store);
    //					me.getView().down('#regCurrencyCode').setValue(store.getAt(0));
    //
    //					me.onView();
    //				}
    //			}
    //		});
    //	},

    onSetCombo_MaterialFlag: function () {
        var me = this;

        var store = this.getViewModel().getStore("panelStore_MaterialFlag");
        store.load({
            params: {
                TAC_CODE: "A0403",
                DR_CR_FLAG: "0",
            },
            callback: function (records, op, success) {
                if (success) {
                    //					me.getView().down('#cbo_MaterialFlag').setValue(records[5].get('CODE_ID'));
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onDelDocu()
     * 내용설명 : 첨부문서삭제
     *-------------------------------------------------------------------------*/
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
                buttonText: {
                    yes: "예(Y)",
                    no: "아니요(N)",
                },
                fn: function (btn) {
                    if (btn == "yes") {
                        sm.set("FACTORY_CODE", gFactoryCode);
                        sm.set("ORDER_NO", me.getView().down("#regOrderNo").getValue());
                        sm.set("OPMAN_CODE", gUserId);
                        sm.set("IUD", "D");
                        store.remove(sm);

                        store.sync({
                            success: function () {
                                showToast("알림", "삭제 하였습니다.");
                            },
                            callback: function () {
                                store.reload();
                            },
                        });
                    }
                },
            });
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onInsert_TMA107DD()
     * 내용설명 : 이력추가
     *-------------------------------------------------------------------------*/
    onInsert_TMA107DD: function (view, record, url) {
        var me = this;

        var store = view.getStore();

        var myObj = {
            FACTORY_CODE: gFactoryCode,
            ORDER_NO: me.getView().down("#regOrderNo").getValue(),
            DOCU_CODE: record.get("DOCU_CODE").trim(),
            VIEW_SEQ: 0,
            EMPLOYEE_NO: gUserId,
            VIEW_TIME: "",
            VIEW_FLAG: "1",
            JIKWI_NAME: gLevelName,
            IUD: "IU",
        };

        Ext.Ajax.request({
            url: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_03_IUD2",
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
                    "열람이력을 저장하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
                );
                return;
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onCellClick()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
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
                "&GubunCode=05";

            me.onInsert_TMA107DD(view, record, url); // 열람이력
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : uploadAfterrender()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    uploadAfterrender: function (fileObj) {
        fileObj.fileInputEl.set({ multiple: "multiple" });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : uploadChange()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    uploadChange: function (btn, e, value) {
        var me = this;

        var ORDER_NO = me.getView().down("#regOrderNo").getValue().trim();

        if (ORDER_NO == "") {
            return;
        }

        this.duringFileSelect = true;

        (upload = btn.fileInputEl.dom), (files = upload.files);

        me.arrayDocu = "";
        me.NAMES = [];
        me.SIZES = [];
        me.TYPES = [];
        value = "";

        if (files) {
            for (var i = 0; i < files.length; i++) {
                me.NAMES.push(files[i].name);
                me.SIZES.push(files[i].size);
                me.TYPES.push(getFileType(files[i].name));
                value = me.NAMES.join(",");
            }
        }

        btn.fileInputEl = btn.button.fileInputEl;
        btn.inputEl.dom.value = value;

        delete this.duringFileSelect;

        me.onLfn_TDO704_TMA107D_IUD(ORDER_NO);
        me.ftpSubmit(ORDER_NO);
    },

    onLfn_TDO704_TMA107D_IUD: function (ORDER_NO) {
        var me = this;

        var vDocCode = "";

        for (var i = 0; i < me.NAMES.length; i++) {
            Ext.Ajax.request({
                url: Ext.manifest.api_url + "/com/common/jvStoreMax_05",
                method: "GET",
                async: false,
                params: {
                    DOCU_CODE: "",
                },
                success: function (response) {
                    var obj = JSON.parse(response.responseText);

                    var DOCU_CODE = obj[0].DOCU_CODE;

                    var myObj = {
                        FACTORY_CODE: gFactoryCode,
                        DOCU_CODE: DOCU_CODE,
                        DOCU_NAME: me.NAMES[i],
                        FILE_SIZE: me.SIZES[i],
                        FILE_EXT: me.TYPES[i].toLowerCase(),
                        ORDER_NO: ORDER_NO,
                        SECURITY_FLAG: "0",
                        OPMAN_CODE: gUserId,
                        IUD: "I",
                    };

                    Ext.Ajax.request({
                        url: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_03_IUD",
                        method: "POST",
                        async: false,
                        params: {
                            data: Ext.util.JSON.encode(myObj),
                        },
                        success: function (response) {
                            if (i == 0) {
                                vDocCode = DOCU_CODE;
                            } else {
                                vDocCode += "," + DOCU_CODE;
                            }
                            me.arrayDocu = vDocCode;
                        },
                        failure: function () {
                            Ext.Msg.alert(
                                "알림",
                                "문서를 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
                            );
                            return;
                        },
                    });
                },
            });
        }
    },

    ftpSubmit: function (ORDER_NO) {
        var me = this;

        var form = this.getView().down("#DocuList").getForm();
        form.submit({
            url: Ext.manifest.api_url + "/com/etc/jvFileUpload?DOCU_CODE=" + me.arrayDocu + "&GUBUN_CODE=05",
            waitMsg: "파일 업로드중..",
            success: function (fp, res) {
                showToast("알림", "파일을 업로드 하였습니다.");
                me.getView().down("filefield").fileInputEl.set({ multiple: "multiple" });
                me.onLsb_GetDocuInfo(ORDER_NO);
            },
            failure: function (response, request) {
                Ext.Msg.alert(
                    "알림",
                    "첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
                );
                me.getView().down("filefield").fileInputEl.set({ multiple: "multiple" });

                var vStr = DOCU_CODE.split(",");
                for (var i = 0; i < vStr.length; i++) {
                    var myObj = {
                        DOCU_CODE: vStr[i],
                        DOCU_NAME: "",
                        FILE_SIZE: 0,
                        FILE_EXT: "",
                        MATERIAL_CODE: "",
                        SECURITY_ALL_OPEN_FLAG: "1",
                        OPMAN_CODE: gUserId,
                        IUD: "D",
                    };

                    Ext.Ajax.request({
                        url: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_03_IUD",
                        method: "POST",
                        async: false,
                        params: {
                            data: Ext.util.JSON.encode(myObj),
                        },
                        success: function (response) { },
                        failure: function () {
                            Ext.Msg.alert(
                                "알림",
                                "잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
                            );
                            return;
                        },
                    });
                }

                me.arrayDocu = "";
                me.onLsb_GetDocuInfo(ORDER_NO);
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBeforeClose()
     * 내용설명 : 변경내용 확인
     *-------------------------------------------------------------------------*/
    onBeforeClose: function () {
        var me = this;

        var grid = me.getView().down("#OrderDetailList");
        var store = grid.getStore();

        var modifiedRecords = store.getModifiedRecords(); // 수정여부 확인
        var removedRecords = store.getRemovedRecords(); // 삭제여부 확인

        if (modifiedRecords.length != 0 || removedRecords.length != 0) {
            Ext.MessageBox.show({
                title: "알림",
                msg: "변경된 내역이 있습니다. <br>저장하시겠습니까?",
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.INFO,
                buttonText: {
                    yes: "예(Y)",
                    no: "아니요(N)",
                },
                fn: function (btn) {
                    if (btn == "yes") {
                        me.onReg();
                    } else if (btn == "no") {
                        //					form.getForm().reset(); // 폼리셋 하지않으면 form.isDirty()에서 계속 걸림
                        store.commitChanges();
                        me.getView().up("tabpanel").getTabBar().closeTab(me.getView().tab);
                    }
                },
            });
            return false;
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onClearTrigger()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onClearTrigger: function (field) {
        var me = this;

        var grid = field.up("grid");

        switch (field.itemId) {
            case "txtUseName": {
                field.setValue("");
                me.getView().down("#txtUseName").setValue("");
                field.getTrigger("clear").hide();

                break;
            }
            case "cboCurrency": {
                field.setValue("");
                //				field.up('form').getForm().findField('TAX_FLAG').setValue('1');
                //				field.up('form').getForm().findField('VAT_GBN').setValue('0');
                field.up("form").getForm().findField("CURRENCY_RATE").setValue(0);

                field.up("form").getForm().findField("IMPORT_FLAG").setValue("0");
                field.up("form").getForm().findField("TAX_FLAG").setValue("1");
                field.up("form").getForm().findField("VAT_GBN").setValue("1");

                var grid = me.getView().down("#OrderDetailList");
                var store = grid.getStore();

                store.each(function (record) {
                    record.set("ORDER_UPRICE", 0);
                    record.set("ORDER_AMOUNT", 0);
                    record.set("ORDER_VAT_AMT", 0);
                    record.set("ORDER_FUPRICE", 0);
                    record.set("ORDER_FAMT", 0);

                    record.set("VAT_DFLAG", "1");
                    record.set("VAT_DGBN", "1");
                });
                break;
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onChange()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onChange: function (combo, value) {
        var me = this;
        console.log(combo.itemId);
        switch (combo.itemId) {
            case "combo_vat_flag": {
                //부가세 포함
                var detailStore = me.getView().down("#OrderDetailList").getStore();
                for (var i = 0; i < detailStore.getCount(); i++) {
                    var rec = detailStore.getAt(i);
                    rec.set("VAT_DFLAG", me.getView().down("#combo_vat_flag").getValue());
                }
                break;
            }
            case "combo_vat_gbn": {
                //부가세구분
                var detailStore = me.getView().down("#OrderDetailList").getStore();
                for (var i = 0; i < detailStore.getCount(); i++) {
                    var rec = detailStore.getAt(i);
                    rec.set("VAT_DGBN", me.getView().down("#combo_vat_gbn").getValue());
                }
                break;
            }
            case "cboCurrency": {
                if (value && value.length > 0) {
                    combo.getTrigger("clear").show();
                } else {
                    combo.getTrigger("clear").hide();
                }

                me.getView().down("#df_Currency").setHidden(!value);
                break;
            }
        }
    },

    onEdit: function (editor, context, eOpts) {
        var me = this;
        console.log("****onEdit****");
        if (context.record.get("INPUT_QTY") > 0) {
            showToast("알림", "가입고가 진행되었습니다. 수정할 수 없습니다.");
            return;
        }
        console.log("editor.grid.itemId : ", editor.grid.itemId);
        if (editor.grid.itemId == "OrderDetailList") {
            console.log(context.field);

            if (context.field == "UNIT_QTY" || context.field == "ORDER_UPRICE") {
                var qty = context.record.get("UNIT_QTY");
                var uprice = context.record.get("ORDER_UPRICE");
                var vat_dflag = context.record.get("VAT_DFLAG");
                var vat_gbn = context.record.get("VAT_DGBN");

                if (vat_dflag == "1") {
                    //1. 과세
                    if (vat_gbn == "0") {
                        //포함

                        var order_tot_amt = qty * uprice;
                        var order_amt = parseInt((qty * uprice) / 1.1);
                        var order_taxamt = order_tot_amt - order_amt;

                        context.record.set("ORDER_AMOUNT", order_amt);
                        context.record.set("ORDER_VAT_AMT", order_taxamt);
                    } else {
                        //미포함
                        context.record.set("ORDER_AMOUNT", qty * uprice);
                        context.record.set("ORDER_VAT_AMT", qty * uprice * 0.1);
                    }
                } else {
                    //2.면세 또는 영세
                    context.record.set("ORDER_AMOUNT", qty * uprice);
                    context.record.set("ORDER_VAT_AMT", 0);
                }
            } else if (context.field == "VAT_DFLAG" || context.field == "VAT_DGBN") {
                var qty = context.record.get("UNIT_QTY");
                var uprice = context.record.get("ORDER_UPRICE");
                var vat_dflag = context.record.get("VAT_DFLAG");
                var vat_gbn = context.record.get("VAT_DGBN");

                if (vat_dflag == "1") {
                    //과세
                    if (vat_gbn == "0") {
                        //포함
                        var order_tot_amt = qty * uprice;
                        var order_amt = parseInt((qty * uprice) / 1.1);
                        var order_taxamt = order_tot_amt - order_amt;

                        context.record.set("ORDER_AMOUNT", order_amt);
                        context.record.set("ORDER_VAT_AMT", order_taxamt);
                    } else {
                        //미포함
                        context.record.set("ORDER_AMOUNT", qty * uprice);
                        context.record.set("ORDER_VAT_AMT", qty * uprice * 0.1);
                    }
                } else {
                    //영세 또는 면세
                    context.record.set("ORDER_AMOUNT", qty * uprice);
                    context.record.set("ORDER_VAT_AMT", 0);
                }
            } else if (context.field == "ORDER_FUPRICE") {
                var qty = context.record.get("ORDER_QTY");
                var fuprice = context.record.get("ORDER_FUPRICE");
                var currency_rate = me.getView().down("#nf_CURRENCY_RATE").getValue();
                var famt = qty * fuprice;
                var uprice = fuprice * currency_rate;
                var order_amout = famt * currency_rate;

                context.record.set("ORDER_FAMT", famt);
                context.record.set("ORDER_UPRICE", uprice);
                context.record.set("ORDER_AMOUNT", order_amout);
            }
        }
    },
    onRenderer_Settle: function (value, meta, rec) {
        //결제조건 스프레드 콤보 설정.
        console.log("onRenderer_Settle");
        var me = this;
        console.log("value", value);
        var store = this.getViewModel().getStore("cbostore_Settle");
        console.log("store", store);
        var record = store.findRecord("CODE_ID", value);

        if (record) {
            value = record.get("CODE_NAME");
        }

        if (value == null || value == "null") {
            value = "";
        }
        return value;
    },

    onRenderer_VATFlag: function (value, meta, rec) {
        //결제조건 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore("cbostore_VatFlag");
        var record = store.findRecord("CODE_ID2", value);
        if (record) {
            value = record.get("CODE_NAME_FULL");
        }

        if (value == null || value == "null") {
            value = "";
        }
        return value;
    },
    onRenderer_VATGbn: function (value, meta, rec) {
        //결제조건 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore("cbostore_VatGbn");
        var record = store.findRecord("CODE_ID2", value);
        if (record) {
            value = record.get("CODE_NAME_FULL");
        }

        if (value == null || value == "null") {
            value = "";
        }
        return value;
    },
    onRenderer_Status: function (value, meta, rec) {
        //결제조건 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore("cboStore_StatusGbn");
        var record = store.findRecord("STATUS_GBN", value);
        if (record) {
            value = record.get("STATUS_GBN_NAME");
        }

        if (value == null || value == "null") {
            value = "";
        }
        return value;
    },
    onRenderer_Import: function (value, meta, rec) {
        //결제조건 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore("cboStore_ImportGbn");
        var record = store.findRecord("IMPORT_FLAG", value);
        console.log("store", store);

        if (record) {
            value = record.get("IMPORT_FLAG_NAME");
        }

        if (value == null || value == "null") {
            value = "";
        }
        return value;
    },
    onRenderer_orderGbn: function (value, meta, rec) {
        //결제조건 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore("cboStore_OrderGBN");
        var record = store.findRecord("GBN_CODE", value);
        console.log(record);
        if (record) {
            value = record.get("GBN_NAME");
        }

        if (value == null || value == "null") {
            value = "";
        }
        return value;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onRenderer_OrderGBN()
     * 내용설명 : 발주구분 세팅 랜더러
     *-------------------------------------------------------------------------*/
    // onRenderer_OrderGBN: function (value, meta, rec) {
    //   //발주구분 스프레드 콤보 설정.
    //   var me = this;

    //   var store = this.getViewModel().getStore("GridCboStore_OrderGBN");
    //   var record = store.findRecord("GBN_CODE", value);
    //   if (record) {
    //     value = record.get("GBN_NAME");
    //   }

    //   if (value == null || value == "null") {
    //     value = "";
    //   }
    //   return value;
    // },

    onSetCbo_Settle: function () {
        var me = this;

        var store = this.getViewModel().getStore("cbostore_Settle");
        store.load({
            params: {
                SYS_ID: window.localStorage.getItem("sysId"),
                LANG_CD: window.localStorage.getItem("lang"),
                CODE_ID1: "549",
            },
            callback: function (records, operation, success) {
                if (success) {
                    me.getView().down("#combo_01").setStore(store);

                    //me.getView().down('#combo_01').setValue(store.getAt(1));
                }
            },
        });
    },
    onSetCbo_VatFlag: function () {
        var me = this;
        var store = this.getViewModel().getStore("cbostore_VatFlag");
        store.load({
            params: {
                SYS_ID: window.localStorage.getItem("sysId"),
                LANG_CD: window.localStorage.getItem("lang"),
                CODE_ID1: "537",
            },
            callback: function (records, operation, success) {
                if (success) {
                    // me.getView().down("#combo_vat_flag").setStore(store);
                    me.getView().down("#combo_vat_flag").setValue(1);
                    //me.getView().down('#combo_vat_flag').setValue(store.getAt(0));
                }
            },
        });
    },
    onSetCbo_VatGbn: function () {
        var me = this;

        var store = this.getViewModel().getStore("cbostore_VatGbn");
        store.load({
            params: {
                SYS_ID: window.localStorage.getItem("sysId"),
                LANG_CD: window.localStorage.getItem("lang"),
                CODE_ID1: "531",
            },
            callback: function (records, operation, success) {
                if (success) {
                    // me.getView().down("#combo_vat_gbn").setStore(store);
                }
            },
        });
    },


    onView: function () {
        var me = this;
        var gridMain = me.getView().down("#OrderMainList");
        var FROM_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
        var TO_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
        var ORDER_NO = me.getView().down("#searchOrderNo").getValue();
        var SEARCH_ITEM = me.getView().down("#searchItem").getValue();
        var CUSTOMER_NAME = me.getView().down("#searchCustName").getValue();
        var CF_CHARGE_NAME = me.getView().down("#searchChargeName").getValue();
        var PLANT_CODE = me.getView().down("#cbo_Plant").getValue().toString();
        var store = this.getViewModel().getStore("gridStore_OrderMainList");

        store.load({
            params: {
                FROM_DATE: FROM_DATE,
                TO_DATE: TO_DATE,
                ORDER_NO: ORDER_NO,
                SEARCH_ITEM: SEARCH_ITEM,
                CUSTOMER_NAME: CUSTOMER_NAME,
                CF_CHARGE_NAME: CF_CHARGE_NAME,
                PLANT_CODE: PLANT_CODE,
                OPMAN_CODE: gUserId,
                MATERIAL_NAME: "",
                MATERIAL_SPEC: "",
                PLANT_CODE: PLANT_CODE,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        me.onNew();
                        return;
                    }
                    console.log(me.rSelect);
                    gridMain.getSelectionModel().select(me.rSelect);

                    var order_no = gridMain.getSelectionModel().getSelection()[0].get("ORDER_NO");

                    //후가공 자재출고내역 조회
                    me.onView_grid03(order_no);
                }
            },
        });
    },


    // onView2: function (pOrderNo) {
    //     var me = this;
    //     var gridMain = me.getView().down("#OrderMainList");
    //     var store = this.getViewModel().getStore("gridStore_OrderMainList");
    //     store.load({
    //         params: {
    //             FROM_DATE: "",
    //             TO_DATE: "",
    //             ORDER_NO: pOrderNo,
    //             SEARCH_ITEM: "",
    //             CUSTOMER_NAME: "",
    //             PLANT_CODE: "",
    //             OPMAN_CODE: gUserId,
    //             MATERIAL_NAME: "",
    //             MATERIAL_SPEC: "",
    //             CF_CHARGE_NAME: ""
    //         },
    //         callback: function (records, op, success) {
    //             if (success) {
    //                 if (records.length == 0) {
    //                     //						me.onNew();
    //                     return;
    //                 }
    //                 var treepanel = me.getView().down("#OrderMainList");
    //                 var record = store.findRecord("ORDER_NO", me.rRecord ? me.rRecord.get("ORDER_NO") : "");
    //                 if (record) {
    //                     me.rSelect = store.indexOf(record);
    //                 } else {
    //                     me.rSelect = 0;
    //                 }
    //                 gridMain.getSelectionModel().select(me.rSelect);
    //             }
    //         },
    //     });
    // },

    onView2: function (strOrderNo, strOrderDate, strCustName, strPlantCode) {
        var me = this;
        var gridMain = me.getView().down("#OrderMainList");
        var FROM_DATE = Ext.util.Format.date(strOrderDate, "Ymd");
        var TO_DATE = Ext.util.Format.date(strOrderDate, "Ymd");
        var ORDER_NO = strOrderNo;
        var SEARCH_ITEM = "";
        var CUSTOMER_NAME = strCustName;
        var CF_CHARGE_NAME = me.getView().down("#searchChargeName").getValue();
        var PLANT_CODE = strPlantCode;

        var store = this.getViewModel().getStore("gridStore_OrderMainList");
        store.load({
            params: {
                FROM_DATE: FROM_DATE,
                TO_DATE: TO_DATE,
                ORDER_NO: ORDER_NO,
                SEARCH_ITEM: SEARCH_ITEM,
                CUSTOMER_NAME: CUSTOMER_NAME,
                CF_CHARGE_NAME: CF_CHARGE_NAME,
                PLANT_CODE: PLANT_CODE,
                OPMAN_CODE: gUserId,
                MATERIAL_NAME: "",
                MATERIAL_SPEC: "",
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        me.onNew();
                        return;
                    }
                    gridMain.getSelectionModel().select(me.rSelect);
                }
            },
        });
    },

    onView_Main: function (pStore) {
        var me = this;

        var gridMain = me.getView().down("#OrderMainList");

        var FROM_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
        var TO_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
        var ORDER_NO = me.getView().down("#searchOrderNo").getValue();
        var SEARCH_ITEM = me.getView().down("#searchItem").getValue();
        var CUSTOMER_NAME = me.getView().down("#searchCustName").getValue();
        var PLANT_CODE = me.getView().down("#cbo_Plant").getValue().toString();
        var CF_CHARGE_NAME = "";

        var store = this.getViewModel().getStore("gridStore_OrderMainList");

        store.load({
            params: {
                FROM_DATE: FROM_DATE,
                TO_DATE: TO_DATE,
                ORDER_NO: ORDER_NO,
                SEARCH_ITEM: SEARCH_ITEM,
                CUSTOMER_NAME: CUSTOMER_NAME,
                PLANT_CODE: PLANT_CODE,
                OPMAN_CODE: gUserId,
                CF_CHARGE_NAME: CF_CHARGE_NAME,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    if (pStore.getCount() != 0) {
                        gridMain.getSelectionModel().select(me.rSelect);
                    } else {
                        me.onNew();
                    }
                }
            },
        });
    },
    onView3: function (pOrderNo) {
        var me = this;

        var grid = me.getView().down("#OrderMainList"); //
        var store = this.getViewModel().getStore("gridStore_OrderMainList");

        store.load({
            params: {
                FROM_DATE: "",
                TO_DATE: "",
                ORDER_NO: pOrderNo,
                SEARCH_ITEM: "",
                CUSTOMER_NAME: "",
                PLANT_CODE: "",
                OPMAN_CODE: gUserId,
                CF_CHARGE_NAME: "",
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    const findRecord = store.findRecord("ORDER_NO", pOrderNo ? pOrderNo : "", 0, false, false, true);
                    me.rSelect = findRecord ? findRecord : store.getAt(0);

                    grid.setSelection(me.rSelect);
                    grid.getView().focusRow(me.rSelect, true);
                }
            },
        });
    },

    onSelect: function (grid, record, index, eOpts) {
        var me = this;
        console.log(grid.view.ownerCt);
        console.log(grid.view.ownerCt.itemId);
        if (grid.view.ownerCt.itemId == "OrderMainList") {
            me.rSelect = index;
            // me.rSelect = record;
            var form = me.getView().down("#form_Main");
            form.getForm().loadRecord(record);
            //뭔지 모르겠지만 부가세여부가 변경이 안되서 강제로 값을 세팅함.
            me.getView().down("#combo_vat_gbn").setValue(record.get("VAT_GBN"));

            var OrderNo = record.get("ORDER_NO");
            me.onDetailView(OrderNo);
            //후가공 내역조회
            me.onView_grid03(OrderNo);
            me.rSelect_01 = "";

            // grid_03 탭 활성화
            me.getView().down("#grid_03").setDisabled(false);
        }
    },
    onSelect_01: function (grid, record, index, eOpts) {
        var me = this;

        if (grid.view.ownerCt.ownerCt.itemId == "grid_03") {
            // me.rSelect = index;
            me.rSelect_01 = record;
        }
    },
    onDetailView: function (value) {
        var me = this;
        var ORDER_NO = value;
        var store = this.getViewModel().getStore("gridStore_OrderDetailList");

        var Cnt = 0;

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                ORDER_NO: ORDER_NO,
                OPMAN_CODE: gUserId,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    } else {
                        for (var i = 0; i < store.getCount(); i++) {
                            var rec = store.getAt(i);
                            if (rec.get("FAKE_INPUT_QTY") > 0) {
                                Cnt++;
                            }
                        }

                        if (Cnt > 0) {
                            me.getView().down("#regOrderDate").setReadOnly(true); //발주일
                            me.getView().down("#regCustName").setReadOnly(true); //구매처
                            me.getView().down("#regWareHouseName").setReadOnly(true); //구매처
                            me.getView().down("#txtUseName").setReadOnly(true); //구매처
                            me.getView().down("#cboImport").setReadOnly(true); //구매처
                            me.getView().down("#cboStatus").setReadOnly(true); //구매처
                            me.getView().down("#combo_01").setReadOnly(true); //구매처
                            me.getView().down("#WMA202_tfVendor_Addr").setReadOnly(true); //구매처
                            me.getView().down("#WMA202_tfVendor").setReadOnly(true);

                            me.getView().down("#cboCurrency").setReadOnly(true);
                            me.getView().down("#nf_CURRENCY_RATE").setReadOnly(true);
                            me.getView().down("#combo_vat_flag").setReadOnly(true);
                            me.getView().down("#combo_vat_gbn").setReadOnly(true);
                            me.getView().down("#cboOrderGbn").setReadOnly(true);
                        } else {
                            me.getView().down("#regOrderDate").setReadOnly(false); //발주일
                            me.getView().down("#regCustName").setReadOnly(false); //구매처
                            me.getView().down("#regWareHouseName").setReadOnly(false); //구매처
                            me.getView().down("#txtUseName").setReadOnly(false); //구매처
                            me.getView().down("#cboImport").setReadOnly(false); //구매처
                            me.getView().down("#cboStatus").setReadOnly(false); //구매처
                            me.getView().down("#combo_01").setReadOnly(false); //구매처
                            me.getView().down("#WMA202_tfVendor_Addr").setReadOnly(false); //구매처
                            me.getView().down("#WMA202_tfVendor").setReadOnly(false);

                            me.getView().down("#cboCurrency").setReadOnly(false);
                            me.getView().down("#nf_CURRENCY_RATE").setReadOnly(false);
                            me.getView().down("#combo_vat_flag").setReadOnly(false);
                            me.getView().down("#combo_vat_gbn").setReadOnly(false);
                            me.getView().down("#cboOrderGbn").setReadOnly(false);
                        }

                        return;
                    }

                    //첨부파일을 조회한다
                    me.onLsb_GetDocuInfo(ORDER_NO);
                }
            },
        });
    },
    onView_grid03: function (order_no) {
        var me = this;
        var grid = me.getView().down("#grid_03");
        var store = grid.getStore();
        var today = Ext.util.Format.date(me.getView().down("#regOrderDate").getValue(), "Ymd");

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                ORDER_NO: order_no,
                STR_CUR_DATE: today,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    for (var i = 0; i < records.length; i++) {
                        var rec = records[i];
                        if (rec.get("OUTPUT_REQ_NO") == "") {
                            rec.set("WAREHOUSE_CODE", me.getView().down("#regCustCode").getValue());
                            rec.set("WAREHOUSE_NAME", me.getView().down("#regCustName").getValue());
                            rec.set("WL_CODE", "000000");
                            rec.set("WL_NAME", "미적용");
                            rec.set("USE_CODE", "001");
                            rec.set("USE_NAME", "생산");
                            rec.set("OUT_DATE", Ext.util.Format.date(getServerDateSync(), "Ymd"));
                        }
                    }
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onLsb_GetDocuInfo()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onLsb_GetDocuInfo: function (ORDER_NO) {
        var me = this;
        var store = this.getViewModel().getStore("gridStore_Docu");
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                ORDER_NO: ORDER_NO,
                OPMAN_CODE: gUserId,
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
    /*-------------------------------------------------------------------------
     * 이벤트명 : onOpenDocu()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onOpenDocu: function (grid, rowIndex, colIndex) {
        var me = this;

        grid.getSelectionModel().select(rowIndex);
        var sm = grid.getSelectionModel().getSelection()[0];

        var win;
        if (!win) {
            win = Ext.create("iPlusERP.view.common.window.FrmSY109_Window");
            win.getController().onSetView_04(this, sm.get("ORDER_NO").trim(), "", sm.get("DOCU_CODE").trim());
        }
        win.show();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtnClick()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onBtnClick: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case "btnJumpOutput": {
                break;
            }
            case "btn_AddReqItem": {
                me.onBtn_AddReqItem(btn); // 발주서대상품목추가
                break;
            }
            case "btnCopy": {
                me.onBtn_CopyMaterial(btn); //
                break;
            }
            case "btn_AddMaterial": {
                me.onBtn_AddMaterial(btn); // 품목임의추가
                break;
            }
            case "btn_Apply": {
                me.onBtn_Menu_Click(btn); // 접수일 적용
                break;
            }
            case "btn_Search": {
                me.onView_SearchField(btn); // 검색어로 조회
                break;
            }
            case "btn_SearchReset": {
                me.onReset_SearchField(btn); // 검색어 초기화
                break;
            }
            case "btn_OptionApply": {
                me.onView_OptionField(btn); // 선택사항 적용
                break;
            }
            case "btn_OptionReset": {
                me.onReset_OptionField(btn); // 선택사항 초기화
                break;
            }
            case "btn_RegReq": {
                me.onRegReq(btn); // 선택사항 초기화
                break;
            }
            case "btn_DeleteReq": {
                me.onDeleteReq(btn); // 선택사항 초기화
                break;
            }
            case "btn_Delivery_Apply": {
                me.onSet_Apply_Bulk(btn);
                break;
            }
            case "btn_PayPlanDate_Apply": {
                me.onSet_Apply_Bulk(btn);
                break;
            }
        }
    },
    onSet_Apply_Bulk: function (btn) {
        var me = this;
        var grid = me.getView().down("#OrderDetailList");
        var store = grid.getStore();

        if (store.getCount() === 0) {
            Ext.Msg.alert(replaceLocale("알림"), replaceLocale("품목을 추가하시기 바랍니다."));
            return;
        }

        switch (btn.itemId) {
            case "btn_Delivery_Apply":
                for (i = 0; i < store.getCount(); i++) {
                    var rec = store.getAt(i);
                    rec.set("DELIVERY_DATE", me.getView().down("#dtDeliveryDate").getValue());
                }
                Ext.Msg.alert(replaceLocale("알림"), replaceLocale("납기일") + " " + replaceLocale("적용완료"));
                break;
            case "btn_PayPlanDate_Apply":
                for (i = 0; i < store.getCount(); i++) {
                    var rec = store.getAt(i);
                    rec.set("PAY_PLAN_DATE", me.getView().down("#dtPayPlanDate").getValue());
                }
                Ext.Msg.alert(replaceLocale("알림"), replaceLocale("결제예정일") + " " + replaceLocale("적용완료"));
                break;
        }
    },
    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up("button");

        if (btn.itemId == "btn_SearchDate01") {
            me.onSet_BtnText(btn, "발주일", menu);
        }
    },
    onDeleteReq: function () {
        me = this;
        var grid = me.getView().down("#grid_03");
        var store = grid.getStore();
        var order_no = me.getView().down("#regOrderNo").getValue();
        var isThere = false;
        var sCnt = 0;
        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get("DELETE")) {
                sCnt += 1;
                isThere = true;
            }
        }

        if (!isThere) {
            Ext.Msg.alert("알림", "삭제 대상을 선택하세요.");
            return;
        }

        let items = [];
        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get("DELETE")) {
                rec.set("FACTORY_CODE", gFactoryCode);
                rec.set("OPMAN_CODE", gUserId);
                rec.set("OUT_GBN", "");
                rec.set("IRU", "D");
                rec.set("MATERIAL_CODE", "");
                rec.set("OUTPUT_FLAG", "0");
                rec.set("T_ORDER_NO", "");
                rec.set("T_ORDER_HISTNO", "0");
                rec.set("T_ORDER_SEQNO", "0");
                rec.set("T_ITEM_CODE", "");
                rec.set("USE_CODE", "");
                rec.set("CONFIRM_FLAG", "");
                rec.set("SAVE_TIME_STOCK_QTY", 0);
                rec.set("MATERIAL_CODE", "");
                rec.set("DRAWING_NO", "");

                items.push(rec.data);
            }
        }
        Ext.MessageBox.show({
            title: replaceLocale("알림"),
            msg: replaceLocale("선택한 ") + sCnt + replaceLocale("건의 자재출고의뢰건을 삭제할까요?"),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
                yes: replaceLocale("예(Y)"),
                no: replaceLocale("아니요(N)"),
            },
            fn: function (btn) {
                if (btn == "yes") {
                    //저장
                    Ext.Ajax.request({
                        method: "POST",
                        url: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_IUD_01",
                        params: {
                            DELETE_VO: Ext.encode(items),
                        },
                        success: function (response) {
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
                            me.onView_grid03(order_no);
                        },
                        failure: function () { },
                    });
                }
            },
        });
    },
    onRegReq: function () {
        var me = this;
        var order_no = me.getView().down("#regOrderNo").getValue();
        //유효성검사
        isThere = true;
        // 그리드 유효성 체크!
        // console.log("me.onCheckTPR502(): ", me.onCheckTPR502());
        if (!me.onCheckTPR502()) {
            return;
        }
        console.log("isThere: ", isThere);
        if (!isThere) {
            return;
        }

        Ext.MessageBox.show({
            title: replaceLocale("알림"),
            msg: replaceLocale("저장 하시겠습니까?"),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
                yes: replaceLocale("예(Y)"),
                no: replaceLocale("아니요(N)"),
            },
            fn: function (btn) {
                if (btn == "yes") {
                    //저장
                    Ext.Ajax.request({
                        method: "POST",
                        url: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_IUD_01",
                        params: {
                            MAIN_VO: Ext.encode(me.onItemsTPR501()),
                            DETAIL_VO: Ext.encode(me.onItemsTPR502()),
                        },
                        success: function (response) {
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

                                me.rSelectKey = false;
                                return;
                            }
                            me.onView_grid03(order_no);
                            // me.getView().down("#tf_MainNo").setValue(obj.OUTPUT_REQ_NO);
                            // me.onView_OutMain(obj.MAIN_NO.split("/")[0], obj.MAIN_NO.split("/")[1]);
                            // me.onView_OutDetail(obj.MAIN_NO.split("/")[0], obj.MAIN_NO.split("/")[1]);
                        },
                        failure: function () { },
                    });
                }
            },
        });
    },

    onItemsTPR501: function () {
        var me = this;
        // const record = form.getValues();
        const record = {
            FACTORY_CODE: gFactoryCode,
            OUTPUT_REQ_NO: "",
            REG_DATE: Ext.util.Format.date(getServerDateSync(), "Ymd"),
            OUT_DATE: Ext.util.Format.date(getServerDateSync(), "Ymd"),
            ORDER_CHARGE_CODE: gUserId,
            ORDER_DEPT_CODE: gDeptCode,
            CONFIRM_FLAG: "0",
            ETC: "",
            OUTPUT_LINE: "",
            OPMAN_CODE: gUserId,
            CUSTOMER_CODE: me.getView().down("#regCustCode").getValue(),
            PLANT_CODE: gPlantCode,
            IRU: "IU",
        };
        // record.FACTORY_CODE = gFactoryCode;
        // record.OUTPUT_REQ_NO = "";
        // record.REG_DATE = Ext.util.Format.date(getServerDateSync(), "Ymd");
        // record.OUT_DATE = Ext.util.Format.date(getServerDateSync(), "Ymd");
        // record.ORDER_CHARGE_CODE = gUserId;
        // record.ORDER_DEPT_CODE = gDeptCode;
        // record.CONFIRM_FLAG = "0";
        // record.ETC = "";
        // record.OUTPUT_LINE = "";
        // record.OPMAN_CODE = gUserId;
        // record.CUSTOMER_CODE = "";
        // record.PLANT_CODE = gPlantCode;
        // record.IRU = "IU";

        console.log(record);
        return record;
    },
    onItemsTPR502: function () {
        var me = this;

        let items = [];
        var grid = me.getView().down("#grid_03");
        const store = grid.getStore();
        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.get("SELECT")) {
                console.log("record.get(OUT_DATE): ", record.get("OUT_DATE"));
                console.log("record.get(OUT_DATE): ", Ext.util.Format.date(record.get("OUT_DATE"), "Ymd"));
                record.set("FACTORY_CODE", gFactoryCode);
                record.set("MAT_CODE", record.get("BF_MATERIAL_CODE"));
                record.set("OUT_GBN", "001");
                record.set("USE_CODE", "001");
                record.set("OUTPUT_FLAG", "0");
                record.set("T_ORDER_NO", record.get("ORDER_NO"));
                record.set("T_ORDER_HISTNO", 1);
                record.set("T_ORDER_SEQNO", record.get("ORDER_SEQNO"));
                record.set("T_ITEM_CODE", record.get("MATERIAL_CODE"));
                record.set("CONFIRM_FLAG", "0");
                record.set("DRAWING_NO", "");
                record.set("OPMAN_CODE", gUserId);
                record.set("IRU", !record.get("IRU") ? "IU" : "D");
                // record.set("MATERIAL_CODE", me.rSelect.get("MATERIAL_CODE"));
                record.set("OUT_DATE", Ext.util.Format.date(record.get("OUT_DATE"), "Ymd"));

                Ext.Ajax.request({
                    url: Ext.manifest.api_url + "/com/CS/WCS500/jvWCS503_04_GET_NOW_QTY",
                    params: {
                        SEARCH_ITEM_NAME: record.get("MATERIAL_CODE"),
                        OUT_WAREHOUSE_CODE: record.get("WAREHOUSE_CODE"),
                    },
                    async: false,
                    success: function (response) {
                        var obj = JSON.parse(response.responseText);

                        if (obj.length > 0) {
                            me.rNowQty = Number(obj[0].STOCK_QTY);
                        } else {
                            me.rNowQty = 0;
                        }
                        record.set("SAVE_TIME_STOCK_QTY", me.rNowQty);
                    },
                    failure: function () {
                        Ext.Msg.alert(
                            "알림",
                            "선택한 창고의 재고량을 가져오는중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
                        );
                    },
                });
                items.push(record.data);
            }
        }
        console.log(items);
        return items;
    },
    onCheckTPR502: function (grid) {
        //유효성 검사
        var me = this;
        var chkCnt = 0;

        var grid = me.getView().down("#grid_03");
        var store = grid.getStore();
        //		var Now_Date = Ext.util.Format.date(getServerDateSync(), 'Ymd');

        var nowDate = getServerDateSync();
        // nowDate.setDate(nowDate.getDate() - 14);

        var Now_Date = Ext.util.Format.date(nowDate, "Ymd");
        console.log("store.getCount(): ", store.getCount());
        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            if (record.get("SELECT")) {
                if (record.get("ORDER_QTY") == 0) {
                    showToast("알림", "입고 수량이 0입니다.");
                    onCellEditFocus2(i, "ORDER_QTY", grid);
                    isThere = false;

                    return isThere;
                }

                if (record.get("WAREHOUSE_NAME") == "") {
                    showToast("알림", "입고창고를 선택하세요.");
                    onCellEditFocus2(i, "WAREHOUSE_NAME", grid);
                    isThere = false;
                    return isThere;
                }
                if (record.get("WL_NAME") == "") {
                    showToast("알림", "LOCATION을 선택하세요.");
                    onCellEditFocus2(i, "WL_NAME", grid);
                    isThere = false;
                    return isThere;
                }
                if (record.get("USE_NAME") == "") {
                    showToast("알림", "사용용도를 선택하세요.");
                    onCellEditFocus2(i, "USE_NAME", grid);
                    isThere = false;
                    return isThere;
                }
                if (record.get("OUT_DATE") == "") {
                    showToast("알림", "불출요청일을 선택하세요.");
                    onCellEditFocus2(i, "OUT_DATE", grid);
                    isThere = false;
                    return isThere;
                }
                chkCnt++;
            }
        }
        console.log("chkCnt: ", chkCnt);
        if (chkCnt == 0) {
            isThere = false;
            showToast("알림", "처리할 출고건을 선택하여 주십시요.");
            return false;
        }

        return isThere;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_BtnText()
     * 내용설명 : 요청일 세팅
     *-------------------------------------------------------------------------*/
    onSet_BtnText: function (btn, defaultText, menu) {
        var me = this;

        var settingDate = getServerDateSync(),
            fromDate = getServerDateSync(),
            toDate = getServerDateSync(),
            gubun = menu.gubun;

        if (gubun == "00") {
            settingText = defaultText;
            fromDate.setMonth(fromDate.getMonth() - 1);

            if (btn.itemId == "btn_SearchDate02" || btn.itemId == "btn_SearchDate03") {
                fromDate = null;
                toDate = null;
            }
        } else {
            if (gubun == "01") {
                fromDate.setDate(fromDate.getDate() - 1);
            } else if (gubun == "02") {
                fromDate.setDate(fromDate.getDate() - 7);
            } else if (gubun == "03") {
                fromDate.setMonth(fromDate.getMonth() - 1);
            } else if (gubun == "04") {
                fromDate.setFullYear(fromDate.getFullYear() - 1);
            } else if (gubun == "05") {
                fromDate = me
                    .getView()
                    .down("#" + btn.dfLink + "_FromDate")
                    .getValue();
                toDate = me
                    .getView()
                    .down("#" + btn.dfLink + "_ToDate")
                    .getValue();
                menu.ownerCt.hide();
            }

            me.getView()
                .down("#" + btn.dfLink + "_FromDate")
                .setValue(fromDate);
            me.getView()
                .down("#" + btn.dfLink + "_ToDate")
                .setValue(toDate);

            fromDate = me
                .getView()
                .down("#" + btn.dfLink + "_FromDate")
                .getValue();
            toDate = me
                .getView()
                .down("#" + btn.dfLink + "_ToDate")
                .getValue();

            settingText =
                defaultText +
                " " +
                Ext.util.Format.date(fromDate, "Y/m/d") +
                "~" +
                Ext.util.Format.date(toDate, "Y/m/d");
        }

        btn.setText(settingText);

        me.onView();
    },
    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down("#searchCustName").getValue(),
            search2 = me.getView().down("#searchChargeName").getValue(),
            search3 = me.getView().down("#searchItem").getValue(),
            search4 = me.getView().down("#searchOrderNo").getValue();

        if (search1 || search2 || search3 || search4) {
            btn.up("button").setText("검색어 설정됨");
        } else {
            btn.up("button").setText("검색어");
        }

        var menu = btn.up("toolbar").ownerCt;
        menu.hide();

        me.onView();
    },

    onReset_SearchField: function (btn) {
        var me = this;

        btn.up("button").setText("검색어");

        me.getView().down("#searchCustName").setValue("");
        me.getView().down("#searchChargeName").setValue("");
        me.getView().down("#searchItem").setValue("");
        me.getView().down("#searchOrderNo").setValue("");
    },
    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down("#cbo_Plant").getValue();
        if (opt1 || opt2 || opt3) {
            btn.up("button").setText("선택사항 설정됨");
        } else {
            btn.up("button").setText("선택사항");
        }

        var menu = btn.up("toolbar").ownerCt;
        menu.hide();

        me.onView();
    },
    onReset_OptionField: function (btn) {
        var me = this;

        btn.up("button").setText("선택사항");
        me.getView().down("#cbo_Plant").setValue("");
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtn_CopyMaterial()
     * 내용설명 : 선택품목 발주 신규등록
     *-------------------------------------------------------------------------*/
    onBtn_CopyMaterial: function (btn) {
        var me = this;

        var store = me.getView().down("#OrderDetailList").getStore();

        me.getView().down("#form_Main").reset(); // 세부정보 폼 초기화

        me.getView().down("#combo_vat_flag").setValue(0);
        me.getView().down("#combo_vat_gbn").setValue(1);
        me.getView().down("#combo_01").setValue("002");
        me.getView().down("#regCurrencyCode").setValue("000002");

        me.getView().down("#regOrderDate").setValue(getServerDateSync());
        me.getView().down("#regOpmanName").setValue(gBaseName); // 요청자 본인으로 초기화
        me.getView().down("#regOpmanCode").setValue(gUserId); // 요청자 본인으로 초기화
        me.getView().down("#regDeptName").setValue(gDeptName); // 요청부서 본인부서 초기화
        me.getView().down("#regDeptCode").setValue(gDeptCode); // 요청부서 본인부서 초기화
        me.getView().down("#regOrderDate").setValue(getServerDateSync()); //요청납기일 당일세팅

        store.each(function (record) {
            if (!record.get("CHECK_FLAG")) {
                store.remove(record);
            } else {
            }
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtn_AddMaterial()
     * 내용설명 : 품목추가
     *-------------------------------------------------------------------------*/
    onBtn_AddMaterial: function (btn) {
        var me = this;

        var cnt = 0;
        var store = me.getView().down("#OrderDetailList").getStore();
        var Main_No = me.getView().down("#regOrderNo").getValue();

        if (me.getView().down("#regCustName").getValue() == "") {
            showToast("알림", "구매처를 선택하여 주십시요.");
            return;
        }
        if (me.getView().down("#regWareHouseName").getValue() == "") {
            showToast("알림", "입고창고를 선택하여 주십시요.");
            return;
        }

        if (Main_No != "") {
            /*=========================================================================
             * 가입고처리된 발주건은 품목추가 불가내용 추가
             * 현재 : 발주가 저장된 건은 품목추가 불가
             * 변경 :	1. 발주건중 가입고 처리된 건이 있을경우.
             * 			2. 발주일자 < 오늘일자 인경우
            =========================================================================*/
            for (var i = 0; i < store.getCount(); i++) {
                var rec = store.getAt(i);

                cnt = cnt + Number(rec.get("INPUT_QTY"));
            }
            if (me.getView().down("#regOrderNo").getValue() != "") {
                showToast("알림", "저장된 발주건은 품목을 추가할 수 없습니다.");
                return;
            }
            if (cnt == 0) {
                showToast("알림", "발주수량을 입력하여 주시기 바랍니다.");
                return;
            }
        }

        var win;

        if (!win) {
            win = Ext.create("iPlusERP.view.common.window.common_Material_PopUp");
            win.getController().pCtrl = me;
            win.getController().pLocation = me.getView().down("#OrderDetailList");
            win.getController().pParam1 = "B";
            win.getController().pParam2 = "";
            win.getController().pParam5 = me.getView().down("#regCustCode").getValue();
            win.getController().pParam6 = me.getView().down("#regCustName").getValue();
            win.getController().pParam7 = "0";
            win.getController().onView();
        }
        win.show();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_Material()
     * 내용설명 : 품목추가 세부항목 그리드에 표시
     *-------------------------------------------------------------------------	*/
    onSet_Material: function (grid, pStore) {
        var me = this;
        var store = me.getView().down("#OrderDetailList").getStore();
        var MaterialNames = "";
        var NowDate = Ext.util.Format.date(me.getView().down("#regOrderDate").getValue(), "Ymd");

        pStore.each(function (record, index) {
            //내려받으려는 제품이 현재 추가되어있는 제품인지를 확인함
            var cnt = 0;

            //같은제품이 존재하지 않는 경우에만 레코드 add
            if (cnt == 0) {
                record.set("FACTORY_CODE", gFactoryCode, { dirth: false });
                record.set("CLOSING_FLAG", "0");
                record.set("ORDER_SEQNO", 0);
                record.set("MANUFACTORY", "");
                record.set("ORDER_QTY", 0);
                record.set("ORDER_UPRICE", 9999);
                record.set("ORDER_AMOUNT", 0);
                record.set("ORDER_VAT_AMT", 0);
                record.set("ORDER_FUPRICE", 0);
                record.set("ORDER_FAMT", 0);
                record.set("CURRENCTY_NAME", "");
                record.set("DELIVERY_DATE", NowDate);
                record.data.PAY_PLAN_DATE = Ext.util.Format.date(record.get("PAY_PLAN_DATE"), "Ymd");
                record.set("PAY_PLAN_DATE", NowDate);
                record.set("REMARK", "");
                record.set("PURCHASE_REQ_NO", "");
                record.set("PURCHASE_SEQNO", 0);
                record.set("WAREHOUSE_NAME", me.getView().down("#regWareHouseName").getValue());
                record.set("WAREHOUSE_CODE", me.getView().down("#regWareHouseCode").getValue());
                record.set("USE_CODE", me.getView().down("#txtUseCode").getValue());
                record.set("USE_NAME", me.getView().down("#txtUseName").getValue());
                record.set("INPUT_QTY", 0);
                record.set("DEFAULT_CUSTOMER_CODE", "");
                record.set("DEFAULT_CUSTOMER_NAME", "");
                record.set("DEFAULT_UPRICE", 0);
                record.set("FIRST_ARTICLE", "");
                record.set("DELIVERY_DATE1", "");
                record.set("DELIVERY_DATE2", "");
                record.set("EA_EXE_ID", "");
                record.set("REMARK2", "");
                record.set("ROHS_FLAG", "");
                record.set("BF_MATERIAL_CODE", "");
                record.set("OUTPUT_REQ_NO", "0");
                record.set("MAT_SEQ", "0");
                record.set("T_ORDER_ORIGIN_FLAG", "");
                record.set("IUD", "IU");
                record.data.DELIVERY_DATE = Ext.util.Format.date(record.get("DELIVERY_DATE"), "Ymd");
                record.set(
                    "PAY_PLAN_DATE",
                    Ext.util.Format.date(me.getView().down("#regOrderDate").getValue(), "Y-m-d")
                );
                record.set("CURRENCY_CODE", me.getView().down("#regCurrencyCode").getValue());
                record.set("OPMAN_CODE", gUserId);
                record.set("VAT_DFLAG", me.getView().down("#combo_vat_flag").getValue());
                record.set("VAT_DGBN", me.getView().down("#combo_vat_gbn").getValue());
                record.set("INPUT_QTY", 0);
                record.set("FAKE_INPUT_QTY", 0);

                Ext.Ajax.request({
                    url: Ext.manifest.api_url + "/com/common/jvStoreFunction_NowQty_Material",
                    async: false,
                    params: {
                        FACTORY_CODE: gFactoryCode,
                        NOW_DATE: NowDate,
                        MATERIAL_CODE: record.get("MATERIAL_CODE"),
                    },
                    success: function (response) {
                        var obj = JSON.parse(response.responseText);
                        if (Number(obj.length) > 0) {
                            record.set("SAVE_TIME_STOCK_QTY", Number(obj[0].NOW_QTY));
                        }
                    },
                    failure: function () {
                        Ext.Msg.alert(
                            "알림",
                            "재고정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
                        );
                        return;
                    },
                });
                record.commit();
                store.add(record);
            }
        });

        //복수 선택된 제품에 대한 알람
        if (MaterialNames != "") {
            //			showToast('알림','선택제품 중 기존에 추가한 ' +cnt+'개의 제품이 있습니다.기존제품은 추가되지 않습니다');
            showToast("알림", "선택제품 중 [" + MaterialNames + "]제품은 이미 추가되어있습니다.");
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_GridStore_OrderGBN()
     * 내용설명 : 발주구분 세팅
     *-------------------------------------------------------------------------*/
    onSet_GridStore_OrderGBN: function () {
        //발주구분
        var me = this;

        var store = this.getViewModel().getStore("GridCboStore_OrderGBN");
        store.load({
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtn_AddReqItem()
     * 내용설명 : 발주서대상 불러오기
     *-------------------------------------------------------------------------*/
    onBtn_AddReqItem: function (btn) {
        var me = this;

        var win;
        var ordergbn = me.getView().down("#cboOrderGbn").getValue();
        var MainNo = me.getView().down("#regOrderNo").getValue();

        if (MainNo != "") {
            showToast(replaceLocale("알림"), replaceLocale("[신규]버튼을 누른후 진행하세요."));
            return;
        }
        if (!ordergbn || ordergbn == "" || ordergbn == null) {
            Ext.Msg.alert(replaceLocale("알림"), replaceLocale("발주구분을 선택하시기 바랍니다."));
            return;
        }

        if (me.getView().down("#regOrderNo").getValue() != "") {
            //showToast('알림', '발주품목을 추가 할 수 없습니다.<br>신규버튼을 눌러 진행하시기 바랍니다.');
            me.onNew();
        }

        if (!win) {
            win = Ext.create("iPlusERP.view.MA.WMA200.WMA202_WIN01");
            win.getController().pCtrl = me;
            win.getController().pLocation = me.getView().down("#OrderDetailList");
            win.getController().pParam1 = ordergbn; //발주구분
            win.getController().pParam2 = "";
            win.getController().onView();
        }
        win.show();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_ReqItem()
     * 내용설명 : 발주서대상 세팅
     *-------------------------------------------------------------------------*/
    onSet_ReqItem: function (grid, pStore, custCD, custNM) {
        var me = this;
        var store = me.getView().down("#OrderDetailList").getStore();
        var MaterialNames = "";
        var PurchaseReqNo = "";
        var NowDate = Ext.util.Format.date(me.getView().down("#regOrderDate").getValue(), "Y-m-d");

        pStore.each(function (record, index) {
            //내려받으려는 제품이 현재 추가되어있는 제품인지를 확인함
            var cnt = 0;
            console.log("record: ", record);
            if (store.length != 0) {
                for (var i = 0; i < store.getCount(); i++) {
                    var Drecord = store.getAt(i);

                    if (
                        Drecord.get("PURCHASE_REQ_NO") == record.get("PURCHASE_REQ_NO") &&
                        Drecord.get("PURCHASE_SEQNO") == record.get("PURCHASE_SEQNO")
                    ) {
                        if (MaterialNames == "") {
                            MaterialNames = record.get("MATERIAL_NAME");
                            PurchaseReqNo = record.get("PURCHASE_REQ_NO");
                        } else {
                            MaterialNames = MaterialNames + "," + record.get("MATERIAL_NAME");
                        }

                        cnt = cnt + 1;
                    }
                }
            }

            if (cnt == 0) {
                record.set("FACTORY_CODE", gFactoryCode);
                record.set("ORDER_NO", "");
                record.set("ORDER_SEQNO", 0, { dirty: false });
                record.set("MATERIAL_CODE", record.get("MATERIAL_CODE"));
                record.set("CHECK_FLAG", "0", { dirty: false });
                record.set("CLOSING_FLAG", "1", { dirty: false });
                record.set("MATERIAL_NAME", record.get("MATERIAL_NAME"));
                record.set("MATERIAL_FLAG", record.get("MATERIAL_FLAG"));
                record.set("MATERIAL_SPEC", record.get("MATERIAL_SPEC"));
                record.set("UNIT_NAME", record.get("UNIT_NAME"));
                record.set("LEAD_TIME", record.get("LEAD_TIME"));
                record.set("LOCATION", record.get("LOCATION"));
                record.set("PURCHASE_REQ_NO", record.get("PURCHASE_REQ_NO"));
                record.set("PURCHASE_SEQNO", record.get("PURCHASE_SEQNO"));
                record.set("ESTIMATE_UPRICE", record.get("ESTIMATE_UPRICE"));
                record.set("REFERENCE", "");
                record.set("DELETE_FLAG", "0", { dirty: false });
                record.set("CURRENCY_NAME", "", { dirty: false });
                record.set("CURRENCY_CODE", "", { dirty: false });

                // record.set("T_ORDER_NO", "", { dirty: false });
                record.set("T_ORDER_HISTNO", 1, { dirty: false });
                // record.set("T_ORDER_SEQNO", 0, { dirty: false });
                record.set("T_ITEM_CODE", "");
                record.set("PURCHASE_CNFRM_NO", "");
                record.set("PURCHASE_CNFRM_SEQNO", 0);
                record.set("ESTIMATE_FUPRICE", 0);
                record.set("PURCHASE_AMT", 0);
                record.set("DRAWING_NO", "");
                record.set("SAVE_TIME_STOCK_QTY", record.get("NOW_QTY"), { dirty: false });
                record.set("ESTIMATE_COMPANY", record.get("ESTIMATE_COMPANY"));
                record.set("DELIVERY_DATE", record.get("CNFRM_DELIVERY_DATE"), { dirty: false });
                record.set("PAY_PLAN_DATE", NowDate, { dirty: false });
                record.set("ESTIMATE_UPRICE", 0);
                // record.set("ORDER_GBN_CODE", record.get("ORDER_GBN_CODE"));
                record.set("ORDER_GBN_CODE", me.getView().down("#cboOrderGbn").getValue());
                record.set("ORDER_QTY", record.get("PURCHASE_QTY") - record.get("UNIT_QTY"), { dirty: false });
                record.set("UNIT_QTY", record.get("PURCHASE_QTY") - record.get("UNIT_QTY"), { dirty: false });
                record.set("ORDER_UPRICE", record.get("INPUT_UPRICE"), { dirty: false });
                record.set("VAT_DFLAG", "1");
                record.set("VAT_DGBN", "1");
                record.set("ORDER_VAT_AMT", record.get("INPUT_UPRICE") * record.get("UNIT_QTY") * 0.1, {
                    dirty: false,
                });
                record.set("ORDER_AMOUNT", record.get("INPUT_UPRICE") * record.get("UNIT_QTY"), { dirty: false });

                if (me.getView().down("#regWareHouseCode").getValue() == "") {
                    record.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
                    record.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
                } else {
                    record.set("WAREHOUSE_NAME", me.getView().down("#regWareHouseName").getValue());
                    record.set("WAREHOUSE_CODE", me.getView().down("#regWareHouseCode").getValue());
                }

                record.set("OPMAN_CODE", gUserId);

                record.set("USE_CODE", me.getView().down("#txtUseCode").getValue());
                record.set("REQ_EMP_CODE", record.get("REQ_EMP_CODE"));
                record.set("REQ_EMP_NAME", record.get("REQ_EMP_NAME"));
                record.set("REQ_DEPT_CODE", record.get("REQ_DEPT_CODE"));
                record.set("REQ_DEPT_NAME", record.get("REQ_DEPT_NAME"));
                record.set("REMARK", "", { dirty: false });
                record.set("INPUT_QTY", 0, { dirty: false });
                record.set("FAKE_INPUT_QTY", 0, { dirty: false });
                record.set("PLANT_CODE", record.get("PLANT_CODE"));

                //			    record.set('ORDER_FUPRICE', record.get('PURCHASE_FUPRICE'));
                //			    record.set('ORDER_FAMT', record.get('PURCHASE_FAMT'));
                record.set("ORDER_FUPRICE", 0, { dirty: false });
                record.set("ORDER_FAMT", 0, { dirty: false });

                store.add(record);
            }
        });

        me.getView().down("#regCustCode").setValue(custCD);
        me.getView().down("#regCustName").setValue(custNM);

        //복수 선택된 제품에 대한 알람
        if (MaterialNames != "") {
            showToast(
                "알림",
                "선택제품 중 [ 구매요청번호:" +
                PurchaseReqNo +
                "의<br>" +
                MaterialNames +
                "]제품들은 이미 추가되어있습니다."
            );
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onRowRemove()
     * 내용설명 : 발주품목삭제
     *-------------------------------------------------------------------------*/
    onRowRemove: function (grid, rowIndex, colIndex) {
        var me = this;

        grid.getSelectionModel().select(rowIndex);
        var sm = grid.getSelectionModel().getSelection()[0];
        var store = grid.getStore();

        var grid_Material = me.getView().down("#OrderDetailList");
        var data = grid_Material.getSelectionModel().getSelection()[0];

        //		if (Number(data.get('REVISION_SEQ')) != Number(sm.get('REVISION_SEQ'))) {
        //			return;
        //		}

        //		if (me.rSelectItemGroupFlag == '0') {
        //			Ext.Msg.alert('알림', '품군일 경우만 변경할 수 있습니다.');
        //			return;
        //		}
        console.log(Number(data.get("INPUT_QTY")));
        if (Number(data.get("INPUT_QTY")) != 0) {
            showToast("알림", "가입고된 발주건은 삭제할 수 없습니다.");
            return;
        }
        if (sm) {
            sm.set("FACTORY_CODE", gFactoryCode);
            sm.set("", gUserId);
            sm.set("IUD", "D");
            store.remove(sm);
        }

        if (me.getView().down("#regOrderNo").getValue() != "") {
            me.onReg(me.getView().down("#regOrderNo").getValue());
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onOpenWindow()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onOpenWindow: function (c) {
        var me = this;
        console.log("c.itemId : ", c.itemId);
        if (c.itemId == "col_useName") {
            var win;
            if (!win) {
                win = Ext.create({ xtype: "FrmSY108_Window" });
                win.fireEvent("setView", me, "426", c);
            }
            win.show();
        } else if (c.itemId == "regCNFRMEmpName") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.common.window.FrmHR107_Window");
                win.getController().onSetView(me, c, "");
                win.getController().onView();
            }
            win.show();
        } else if (c.itemId == "regCNFRMDeptName") {
            var win;
            if (!win) {
                win = Ext.create({ xtype: "FrmHR108_Window" });
                win.getController().onSetView(me, c, "");
            }
            win.show();
        } else if (c.itemId == "txtUseName") {
            var win;
            if (!win) {
                win = Ext.create({ xtype: "FrmSY108_Window" });
                win.fireEvent("setView", me, "426", c);
            }
            win.show();
        } else if (c.itemId == "regCustName") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.common.window.AddCustomer");
                win.getController().pCtrl = me;
                win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
                win.getController().pParam1 = "";
                win.getController().pParam2 = "";
                win.getController().onView();
            }
            win.show();
        } else if (c.itemId == "regWareHouseName") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
                win.getController().pCtrl = me;
                win.getController().pLocation = c;
                win.getController().pSingleFlag = "1";
                win.getController().pParam1 = "";
                win.getController().pParam2 = "";
                win.getController().pParam3 = "ALL";
                win.getController().pParam4 = "1,3";
                win.down("#panel_BtnAll").setHidden(true);
                win.down("#grid_02").setHidden(true);
                win.getController().onStoreCombo_02();
            }
            win.show();
        } else if (c.itemId == "col_warehouseName") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
                win.getController().pCtrl = me;
                win.getController().pLocation = c.up("grid");
                win.getController().pSingleFlag = "1";
                win.getController().pParam1 = "";
                win.getController().pParam2 = "";
                win.getController().pParam3 = "ALL";
                win.getController().pParam4 = "1,3";
                win.down("#panel_BtnAll").setHidden(true);
                win.down("#grid_02").setHidden(true);
                win.getController().onStoreCombo_02();
            }
            win.show();
        } else if (c.itemId == "col_custName") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
                win.getController().pCtrl = me;
                win.getController().pLocation = c.up("grid"); // field(=textfield전체)를 위치를 win창에 보내기
                win.getController().pParam1 = "";
                win.getController().pParam2 = "";
                win.getController().onView();
            }
            win.show();
        } else if (c.itemId == "WMA202_tfVendor") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.MA.WMA200.WMA202_VW_WIN02");
                win.getController().pCtrl = me;
                win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
                win.getController().pParam1 = "";
                win.getController().pParam2 = "";
                win.getController().onView();
            }
            win.show();
        } else if (c.itemId == "col_ReqWarehouseName") {
            var win;
            if (!win) {
                // win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
                // win.getController().pCtrl = me;
                // win.getController().pLocation = c.up("grid");
                // win.getController().pSingleFlag = "1";
                // win.getController().pParam1 = "";
                // win.getController().pParam2 = "";
                // win.down("#panel_BtnAll").setHidden(true);
                // win.down("#grid_02").setHidden(true);
                // win.getController().onStoreCombo_02();
                win = Ext.create("iPlusERP.view.common.window.AddWareHouse");
                win.getController().pCtrl = me;
                win.getController().pLocation = c.up("grid");
                win.getController().pSingleFlag = true;
                win.getController().pTypeFlag = "1,2,3,4"; // TYPE_FLAG(1:제품창고 2:생산창고 3:자재창고 4:협력업체)
                win.getController().pNotUseFlag = "0"; // 불용재고
            }
            win.show();
        } else if (c.itemId == "col_LocationName") {
            var win;

            if (!me.rSelect_01.get("WAREHOUSE_CODE")) {
                Ext.Msg.alert(replaceLocale("알림"), replaceLocale("의뢰창고를 선택하시기 바랍니다."));
                return;
            }
            if (!win) {
                win = Ext.create("iPlusERP.view.common.window.AddLocation");
                win.getController().pCtrl = me;
                win.getController().pLocation = c.up("grid");
                win.getController().pSingleFlag = true;
                win.getController().pWareHouseCode = me.rSelect_01.get("WAREHOUSE_CODE");
                win.getController().pMaterialCode = "";
                win.getController().pGubun = "0";
            }
            win.show();
        } else if (c.itemId == "col_useName") {
            var win;

            if (!win) {
                win = Ext.create({ xtype: "FrmSY108_Window" });
                win.fireEvent("setView", me, "426", field);
            }
            win.show();
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetValue()
     * 내용설명 : 공통코드 받는 방식
     *-------------------------------------------------------------------------*/
    onSetValue: function (ct, rec, Code, Location) {
        var me = this;
        switch (Location.itemId) {
            case "col_useName":
                // var sm = me.getView().down("#OrderDetailList").getSelectionModel().getSelection()[0];
                var sm = me.getView().down("#grid_03").getSelectionModel().getSelection()[0];
                sm.set("USE_CODE", rec.get("CODE_ID2"));
                sm.set("USE_NAME", rec.get("CODE_NAME_FULL"));
                break;
            case "txtUseName":
                me.getView().down("#txtUseName").setValue(rec.get("CODE_NAME_FULL"));
                me.getView().down("#txtUseCode").setValue(rec.get("CODE_ID2"));
                break;
        }
        ct.getView().close();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_Warehouse()
     * 내용설명 : 입고창고 팝업 후 세팅
     *-------------------------------------------------------------------------*/
    onSet_WORK_Single: function (pRocation, record) {
        var me = this;
        if (pRocation.xtype != "textfield") {
            var sm = pRocation.getSelectionModel().getSelection()[0];
            sm.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
            sm.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
        } else {
            me.getView().down("#regWareHouseName").setValue(record.get("WAREHOUSE_NAME").trim());
            me.getView().down("#regWareHouseCode").setValue(record.get("WAREHOUSE_CODE").trim());

            var detailStore = me.getView().down("#OrderDetailList").getStore();
            for (var i = 0; i < detailStore.getCount(); i++) {
                var rec = detailStore.getAt(i);
                rec.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE").trim());
                rec.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME").trim());
            }
        }
    },
    onSetSingleWareHouse: function (pGrid, pRecord) {
        var me = this;

        const record = pGrid.getSelection()[0];
        record.set("WAREHOUSE_CODE", pRecord.get("WAREHOUSE_CODE"));
        record.set("WAREHOUSE_NAME", pRecord.get("WAREHOUSE_NAME"));
    },
    onSetSingleLocation: function (pGrid, pRecord) {
        var me = this;

        const record = pGrid.getSelection()[0];
        record.set("WL_CODE", pRecord.get("WL_CODE"));
        record.set("WL_NAME", pRecord.get("WL_NAME"));
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_CUSTOMER()
     * 내용설명 : 구매처 선택후 세팅
     *-------------------------------------------------------------------------*/
    onSetSingleCustomer: function (location, record) {
        // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
        var me = this;

        if (location.xtype == "textfield") {
            me.getView().down("#regCustCode").setValue(record.get("CUSTOMER_CODE").trim());
            me.getView().down("#regCustName").setValue(record.get("CUSTOMER_NAME").trim());
        } else {
            var sm = location.getSelectionModel().getSelection()[0];
            sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
            sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_CUSTOMER()
     * 내용설명 : 구매처 선택후 세팅
     *-------------------------------------------------------------------------*/
    onSet_Vendor: function (location, record) {
        // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
        var me = this;

        if (location.xtype == "textfield") {
            me.getView().down("#WMA202_tfVendor").setValue(record.get("GETSPOT").trim());
            me.getView().down("#WMA202_tfVendor_Addr").setValue(record.get("GETADD").trim());
        }
    },

    onKeyDown: function (textfield, event, options) {
        var me = this;

        switch (textfield.name) {
            case "CNFRM_EMP_NAME": {
                if (event.getKey() == event.ENTER && textfield.getValue().length > 0) {
                    if (!win) {
                        var win;
                        win = Ext.create("iPlusERP.view.common.window.FrmHR107_Window");
                        win.getController().onSetView(me, textfield, "");
                        win.lookup("tf_02").setValue(textfield.getValue());
                        win.getController().onView();
                    }
                    win.show();
                }
                break;
            }
            case "Department_Name": {
                if (event.getKey() == event.ENTER && textfield.getValue().length > 0) {
                    if (!win) {
                        var win;
                        win = Ext.create("iPlusERP.view.common.window.FrmHR108_Window");
                        win.getController().onSetView(me, textfield, "");
                        win.down("#textfieldFrmHR108_Window_02").setValue(textfield.getValue());
                    }
                    win.show();
                }
                break;
            }
            case "CUSTOMER_NAME": {
                var win;
                if (!win) {
                    win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
                    win.getController().pCtrl = me;
                    win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
                    win.getController().pParam1 = "";
                    win.getController().pParam2 = "";
                    win.down("#tf_Search").setValue(me.getView().down("#regCustName").getValue());
                    win.getController().onView();
                }
                win.show();
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onReg()
     * 내용설명 : 저장
     *-------------------------------------------------------------------------*/
    onReg: function () {
        var me = this;

        var form = me.getView().down("#form_Main").getForm(),
            values = form.getFieldValues();
        var regOrderNo = me.getView().down("#regOrderNo").getValue();
        var ORDER_DATE = Ext.util.Format.date(me.getView().down("#regOrderDate").getValue(), "Ymd");

        //메인현황 스토어
        var gridMain = me.getView().down("#OrderMainList");
        var storeMain = gridMain.getStore();
        //디테일 스토어
        var gridDetail = me.getView().down("#OrderDetailList");
        var storeDetail = gridDetail.getStore();

        // //		 그리드 유효성 체크!
        if (!me.onCheckTMA202M() || !me.onCheckTMA202D()) {
            return;
        }
        me.getView().getEl().mask(replaceLocale("데이터 처리중.."));

        Ext.Ajax.request({
            method: "POST",
            url: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_IUD",
            params: {
                TMA107VO: Ext.encode(me.onItemWMA202_MAIN(form)),
                TMA108VO: Ext.encode(me.onItemWMA202_DETAIL()),
            },
            success: function (response) {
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
                me.getView().getEl().unmask();
                // me.onView();
                console.log("obj.ORDER_NO : " + obj.ORDER_NO)
                // console.log("obj.data.ORDER_NO : " + obj.data.ORDER_NO)
                me.onView2(obj.ORDER_NO);
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onItemWMA103_MAIN()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onItemWMA202_MAIN: function (form) {
        var me = this;

        var form = me.getView().down("#form_Main").getForm(),
            values = form.getFieldValues();
        var regOrderNo = me.getView().down("#regOrderNo").getValue();
        var ORDER_DATE = Ext.util.Format.date(values.ORDER_DATE, "Ymd");
        var SETTLE_COND_CODE = me.getView().down("#combo_01").getValue();
        //메인현황 스토어
        var gridMain = me.getView().down("#OrderMainList");
        var storeMain = gridMain.getStore();

        //디테일 스토어
        var gridDetail = me.getView().down("#OrderDetailList");
        var storeDetail = gridDetail.getStore();

        const record = form.getValues();

        record.FACTORY_CODE = gFactoryCode;
        record.ORDER_NO = regOrderNo;
        record.CUSTOMER_CODE = me.getView().down("#regCustCode").getValue();
        record.ORDER_DATE = Ext.util.Format.date(me.getView().down("#regOrderDate").getValue(), "Ymd");
        record.ORDER_EMP_CODE = gUserId;
        record.ORDER_DEPT_CODE = gDeptCode;
        record.SHIPPING_METHOD = "";
        record.ORDER_PRT_DATE = ""; //발주서 출력일자
        record.SETTLE_COND_CODE = SETTLE_COND_CODE; //결제조건
        record.ADV_PAY = 0;
        record.ADV_REM_PAY = 0;
        record.OUTGO_NO = "";
        record.REPRESENT_DATE = "";
        record.REFERENCE = me.getView().down("#tf_Refference").getValue();
        record.ORDER_DEPT_FLAG = "2";
        record.OPMAN_CODE = gUserId;
        record.CUST_CHARGE = "";
        record.GETSPOT = me.getView().down("#WMA202_tfVendor").getValue();
        record.GETADD = me.getView().down("#WMA202_tfVendor_Addr").getValue();
        record.ORDER_MGB = "";
        record.ORDER_MEND = "";
        record.OUTORDER = "";
        record.CUST_SEQ = "";
        record.CUST_CHARGE_NAME = me.getView().down("#regCustChrgeName").getValue();
        record.CUST_CHARGE_GRADENAME = "";
        record.CUST_TEL = me.getView().down("#regCustChrgeHP").getValue();
        record.CUST_FAX = me.getView().down("#regCustChrgeFAX").getValue();
        record.CUST_CHARGE_HP = "";
        record.PRINT_FLAG = "";
        record.STATUS_GBN = me.getView().down("#cboStatus").getValue();
        record.CNFRM_NEED_FLAG = "1";
        record.CF_FLAG = "1";
        record.CF_DEPT = "";
        record.CF_CHARGE = gUserId;
        record.CF_DATE = "";
        record.NEGO_CHARGE = "";
        record.CUST_EMAIL = "";
        //		record.CURRENCY_CODE = me.getView().down('#cboCurrency').getValue();
        record.CURRENCY_CODE = "";
        record.CURRENCY_RATE = me.getView().down("#nf_CURRENCY_RATE").getValue();
        record.ORDER_CAUSE = "";
        record.BIOCONTRACT = "";
        record.RCVER_NO = "";
        record.RCV_TIME = "";
        record.ORDER_GBN_CODE = me.getView().down("#cboOrderGbn").getValue();
        record.TAX_FLAG = me.getView().down("#combo_vat_flag").getValue();
        record.TAX_GBN = me.getView().down("#combo_vat_gbn").getValue();
        record.IMPORT_FLAG = me.getView().down("#cboImport").getValue();
        record.SLIP_NO = "";
        record.SLIP_DATE = "";
        record.SLIP_OPMAN_CODE = "";
        record.SLIP_OPTIME = "";
        record.IRU = "IU";

        return record;
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onItemWMA103_DETAIL()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onItemWMA202_DETAIL: function () {
        var me = this;

        let items = [];

        var form = me.getView().down("#form_Main").getForm(),
            values = form.getFieldValues();

        var regOrderNo = me.getView().down("#regOrderNo").getValue();
        var ORDER_DATE = Ext.util.Format.date(me.getView().down("#regOrderDate").getValue(), "Ymd");

        var grid = me.getView().down("#OrderDetailList");
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.dirty) {
                console.log(Ext.util.Format.date(record.get("DELIVERY_DATE"), "Ymd"));
                console.log(Ext.util.Format.date(record.get("PAY_PLAN_DATE"), "Ymd"));
                console.log(record.get("ORDER_AMOUNT"));

                record.set("FACTORY_CODE", gFactoryCode);
                record.set("ORDER_NO", regOrderNo);
                record.set("ORDER_SEQNO", record.get("ORDER_SEQNO"));
                record.set("UNIT_QTY", record.get("UNIT_QTY"));
                record.data.DELIVERY_DATE = Ext.util.Format.date(record.get("DELIVERY_DATE"), "Ymd");
                record.data.PAY_PLAN_DATE = Ext.util.Format.date(record.get("PAY_PLAN_DATE"), "Ymd");
                record.set("CLOSING_FLAG", record.get("CLOSING_FLAG"));
                record.set("CF_FLAG", "1");
                record.set("CF_DEPT", "");
                record.set("CF_CHARGE", gUserId);
                record.set("CF_DATE", ORDER_DATE);
                record.set("OPMAN_CODE", gUserId);
                record.set("USE_CODE", record.get("USE_CODE"));
                record.set("REMARK", record.get("REMARK"));
                record.set("ORDERAUTO_GBN", "1");
                // record.set("T_ORDER_NO", "");
                // record.set("T_ORDER_HISTNO", 1);
                // record.set("T_ORDER_SEQNO", 1);
                record.set("T_ITEM_CODE", "");
                record.set("DEFAULT_CUSTOMER_CODE", "");
                record.set("DEFAULT_CUSTOMER_NAME", "");
                record.set("DEFAULT_UPRICE", 0);
                record.set("TARGET_UPRICE", 0);
                record.set("MIN_PRICE", 0);
                record.set("MAX_PRICE", 0);
                record.set("ESTIMATE_UPRICE", 0);
                record.set("DRAWING_NO", "");
                record.set("ESTIMATE_COMPANY", "");
                record.set("MIN_UPRICE_3YEAR", "");
                record.set("MIN_UPRICE_1YEAR", "");
                record.set("ORDER_FUPRICE", record.get("ORDER_FUPRICE"));
                record.set("ORDER_FAMT", record.get("ORDER_FAMT"));
                record.set("FIRST_ARTICLE", "");
                record.set("DELIVERY_DATE1", "");
                record.set("DELIVERY_DATE2", "");
                record.set("EA_EXE_ID", "");
                record.set("SAMPLE_FLAG", "");
                record.set("REMARK2", "");
                record.set("ROHS_FLAG", "");
                record.set("OUTPUT_REQ_NO", "");
                record.set("MAT_SEQ", "");
                record.set("T_ORDER_ORIGIN_FLAG", "0");
                record.set("VAT_DFLAG", record.get("VAT_DFLAG"));
                record.set("VAT_DGBN", record.get("VAT_DGBN"));
                record.set("IRU", "IU");

                items.push(record.data);
                console.log(record.data);
            }
        }
        return items;
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onCheckTMA103M()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onCheckTMA202M: function () {
        var me = this;

        let isThere = true;

        //메인현황 스토어
        var grid = me.getView().down("#OrderMainList");
        var store = grid.getStore();

        return isThere;
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onCheckTMA103D()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onCheckTMA202D: function () {
        var me = this;

        let isThere = true;

        var grid = me.getView().down("#OrderDetailList");
        var store = grid.getStore();

        var regOrderNo = me.getView().down("#regOrderNo").getValue();
        var ORDER_DATE = Ext.util.Format.date(me.getView().down("#regOrderDate").getValue(), "Ymd");

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인
        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
            isThere = false;
        }

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);
            // console.log("ORDER_DATE", ORDER_DATE);
            console.log("DELIVERY_DATE", Ext.util.Format.date(record.get("DELIVERY_DATE"), "Ymd"));
            console.log("ORDER_DATE", ORDER_DATE);

            if (Ext.util.Format.date(record.get("DELIVERY_DATE"), "Ymd") < ORDER_DATE) {
                showToast("알림", "납기일이 발주일보다 이전입니다.");
                return;
            }

            if (
                record.get("WAREHOUSE_NAME") == "" ||
                record.get("PAY_PLAN_DATE") == "" ||
                record.get("DELIVERY_DATE") == "" ||
                record.get("ORDER_QTY") == 0 ||
                record.get("USE_CODE") == "" ||
                record.get("ORDER_AMOUNT") == 0 ||
                record.get("ORDER_UPRICE") == 0
            ) {
                showToast("알림", "발주수량, 발주단가, 납기일, 결제예정일, 사용용도는 필수입력 사안입니다");
                return;
            }

            if (Ext.util.Format.date(record.get("PAY_PLAN_DATE"), "Ymd") < ORDER_DATE) {
                showToast("알림", "결제예정일이 발주일보다 이전입니다.");
                return;
            }
        }

        return isThere;
    },

    // 인쇄물 출력
    onPrint: function (btn) {
        var me = this;

        var CUST_NAME = me.getView().down("#regCustName").getValue();
        var ORDER_DATE = Ext.util.Format.date(me.getView().down("#regOrderDate").getValue(), "Ymd");

        if (me.getView().down("#regOrderNo").getValue() == "") {
            showToast("알림", "출력대상이 없습니다.");
            return;
        }
        var grid = me.getView().down("#OrderMainList");
        var store = grid.getStore();

        var w = window.open("", "viewer");
        // var url = reportUrl + "MA/WMA200/WMA202_REPORT.jsp?";
        var url = Ext.manifest.reportUrl + "MA/WMA200/WMA202_REPORT.jsp?";

        var form = document.getElementById("printForm_WMA202");
        form.action = url;
        form.target = "viewer";
        form.method = "post";
        form.FACTORY_CODE.value = gFactoryCode;
        form.ORDER_NO.value = me.getView().down("#regOrderNo").getValue();
        form.EMPLOYEE_NO.value = gUserId;
        form.TITLE.value = "발주서_" + CUST_NAME + "_" + ORDER_DATE;
        form.submit();

        // var form = document.getElementById("viewerForm_WSA311");
        // form.action = url;
        // form.target = "viewer";
        // form.method = "post";
        // // form.action = Ext.manifest.reportUrl + "SA/WSA300/WSA311_REPORT_PDF.jsp";
        // // form.target = "viewerForm_WSA311";
        // form.method = "POST";
        // form.ORDER_NO.value = "202501170004";
        // form.submit();

    },

    onDelete: function () {
        var me = this;
        var isThare = false;

        var grid = me.getView().down("#OrderDetailList");
        var store = grid.getStore();

        isThere = false;
        store.each(function (record) {
            if (record.get("CHECK_FLAG")) {
                isThere = true;
                return;
            }
        });
        console.log(isThere);
        if (!isThere) {
            Ext.Msg.alert("알림", "삭제할 대상을 선택하세요.");
            return;
        }
        Ext.MessageBox.show({
            title: "알림",
            msg: "삭제 하시겠습니까?",
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            buttonText: {
                yes: "예(Y)",
                no: "아니요(N)",
            },
            fn: function (btn) {
                if (btn == "yes") {
                    me.getView().getEl().mask(replaceLocale("데이터 삭제중..."));
                    //실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
                    store.each(function (record) {
                        if (record.get("CHECK_FLAG")) {
                            record.set("FACTORY_CODE", gFactoryCode);
                            record.set("EMPLOYEE_NO", gUserId);
                            record.set("IUD", "D");
                            record.set("OPMAN_CODE", gUserId);
                            store.remove(record);
                        }
                    });

                    store.sync({
                        success: function () {
                            me.getView().getEl().unmask();
                            showToast(TITLE_INFO, MESSAGE_DELETE);
                            me.onView_Main(store);
                            return;
                        },
                        callback: function () {
                            me.getView().getEl().unmask();
                            return;
                        },
                    });
                }
            },
        });

        //store.sync();
        //Ext.Msg.alert('알림', '항목을 제거하였습니다.<br> 변경사항 반영하려면 [저장]을 해야합니다..');
    },
    onGetCurrencyRate: function (form) {
        var me = this;

        var dDate = Ext.util.Format.date(form.findField("ORDER_DATE").getValue(), "Ymd");
        var currency = form.findField("CURRENCY_CODE").getDisplayValue();

        console.log(dDate);
        console.log(currency);
        var store = me.getViewModel().getStore("store_Currency");
        store.load({
            params: {
                url: "https://www.koreaexim.go.kr/site/program/financial/exchangeJSON",
                authkey: "kSO82793NWr2QFVHUqRHhnhV5W2xsW1L",
                searchdate: dDate,
                data: "AP01",
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        Ext.Msg.alert("알림", "환율정보를 가져올 수 없습니다.");
                        form.findField("CURRENCY_RATE").setValue(0);
                        return;
                    }
                    store.each(function (record) {
                        if (record.get("cur_unit").substring(0, 3) == currency) {
                            form.findField("CURRENCY_RATE").setValue(record.get("deal_bas_r").replace(",", ""));
                        }
                    });
                }
            },
        });
    },
});
