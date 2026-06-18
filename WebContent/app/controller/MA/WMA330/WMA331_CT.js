Ext.define("iPlusERP.controller.MA.WMA330.WMA331_CT", {
    extend: "Ext.app.ViewController",

    alias: "controller.WMA331_CT",
    rSelect: 0,
    isThere: true,

    init: function () {
        this.control({
            WMA331_VW: {
                //					beforeclose: this.onBeforeClose
                show: this.initForm,
            },
            "WMA331_VW fieldset textfield": {
                //					keypress : this.onKeyDown,
                change: this.onChange,
            },
            "WMA331_VW button": {
                click: "onBtnClick",
            },
            "WMA331_VW #grid_01": {
                select: this.onSelect,
                //					edit: this.onEdit,
                //					beforeedit: this.onBeforeEdit,
                //					beforecheckchange : this.onCheckChange
            },
            "WMA331_VW grid checkcolumn ": {
                //					beforecheckchange : this.onbeforecheckchange
            },
            "WMA331_VW textfield ": {
                keyup: this.onKeyUp,
            },
        });

        this.onInit();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSelect()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onSelect: function (grid, record, index, eOpts) {
        var me = this;

        me.rSelect = index;
        me.rRecord = record;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtnClick()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onBtnClick: function (btn) {
        var me = this;

        //		console.log(btn.itemId);
        switch (btn.itemId) {
            case "btn_Move_WMA321": {
                me.onBtn_Move_WMA321(btn); //입고등록으로 이동
                break;
            }
            case "btn_Move_WMA202": {
                me.onBtn_Move_WMA202(btn); //입고등록으로 이동
                break;
            }
            case "btn_OptionApply": {
                me.onView_OptionField(btn); // 선택사항 적용
                break;
            }
            case "btn_SearchReset": {
                me.onReset_SearchField(btn); // 선택사항 초기화
                break;
            }
            case "btn_OptionReset": {
                me.onReset_OptionField(btn); // 선택사항 초기화
                break;
            }
            case "btn_Search": {
                me.onView_SearchField(btn); // 검색어로 조회
                break;
            }
            case "btn_Apply":
            case "btn_Apply2":
            case "btn_Apply3":
            case "btn_Apply4": {
                me.onBtn_Menu_Click(btn); // 날짜 적용
                break;
            }
        }
    },
    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down("#searchPurchaseReqNo").getValue(),
            search2 = me.getView().down("#searchOrderNo").getValue();
        if (search1 || search2) {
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

        me.getView().down("#searchOrderNo").setValue("");
        me.getView().down("#searchPurchaseReqNo").setValue("");
    },
    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up("button");

        if (btn.itemId == "btn_SearchDate01" || btn.itemId == "btn_SearchDate04") {
            // 접수일 검색
            me.onSet_BtnText(btn, "입고일", menu);
        } else if (btn.itemId == "btn_SearchDate02") {
            // 반출일 검색
            me.onSet_BtnText(btn, "납기일", menu);
        }
    },
    onSet_BtnText: function (btn, defaultText, menu) {
        var me = this;

        var settingDate = getServerDateSync(),
            fromDate = getServerDateSync(),
            toDate = getServerDateSync(),
            gubun = menu.gubun;

        //		console.log(gubun);
        if (gubun == "00") {
            settingText = defaultText;
            fromDate.setMonth(fromDate.getMonth() - 1);

            if (btn.itemId == "btn_SearchDate02" || btn.itemId == "btn_SearchDate03") {
                fromDate = null;
                toDate = null;
            }
            me.getView()
                .down("#" + btn.dfLink + "_FromDate")
                .setValue(fromDate);
            me.getView()
                .down("#" + btn.dfLink + "_ToDate")
                .setValue(toDate);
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

        if (btn.itemId == "btn_SearchDate04") {
            if (me.rRecord) {
                me.onView_TCS2();
            }
            return;
        }

        me.onView();
    },
    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down("#cbo_WareHouse_Out").getValue();
        if (opt1) {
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

        me.getView().down("#cbo_WareHouse_Out").setValue(null);
    },
    onBtn_Move_WMA321: function (btn) {
        var me = this;

        if (!me.rRecord) {
            Ext.Msg.alert("알림", "입고내역을 선택하세요.");
            return;
        }

        var tabPanel = Ext.getCmp("ContentPanel");

        var tree = Ext.ComponentQuery.query("Tree")[0];
        var store = tree.getStore();

        var childNode = store.findRecord("viewType", "WMA321_VW");
        if (!childNode) {
            var xtype = onCreateTap("WMA321_VW", "가입고등록");
            tabPanel.getActiveTab().getController().rRecord = me.rRecord;
            tabPanel.getActiveTab().getController().onView();
            tabPanel
                .getActiveTab()
                .getController()
                .onView_OutMain(me.rRecord.get("FACTORY_CODE"), me.rRecord.get("FAKE_INPUT_NO"));
            tabPanel
                .getActiveTab()
                .getController()
                .onView_OutDetail(me.rRecord.get("FACTORY_CODE"), me.rRecord.get("FAKE_INPUT_NO"));

            return;
        }

        console.log("me.rRecord", me.rRecord);
        var parentNode = store.findRecord("id", childNode.get("MOCODE"));
        parentNode.expand(false, function (aoChildren) {
            tree.getSelectionModel().select(childNode);
            iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
            tabPanel.getActiveTab().getController().rRecord = me.rRecord;
            tabPanel.getActiveTab().getController().onView();
            tabPanel
                .getActiveTab()
                .getController()
                .onView_OutMain(me.rRecord.get("FACTORY_CODE"), me.rRecord.get("INPUT_NO"));
            tabPanel
                .getActiveTab()
                .getController()
                .onView_OutDetail(me.rRecord.get("FACTORY_CODE"), me.rRecord.get("INPUT_NO"));
        });
    },

    onBtn_Move_WMA202: function (btn) {
        var me = this;

        if (!me.rRecord) {
            Ext.Msg.alert("알림", "입고내역을 선택하세요.");
            return;
        }

        var tabPanel = Ext.getCmp("ContentPanel");

        var tree = Ext.ComponentQuery.query("Tree")[0];
        var store = tree.getStore();

        var childNode = store.findRecord("viewType", "WMA202_VW");
        if (!childNode) {
            var xtype = onCreateTap("WMA202_VW", "발주등록");
            tabPanel.getActiveTab().getController().rRecord = me.rRecord;
            tabPanel.getActiveTab().getController().onView2(me.rRecord.get("ORDER_NO"));
            return;
        }

        var parentNode = store.findRecord("id", childNode.get("MOCODE"));
        parentNode.expand(false, function (aoChildren) {
            tree.getSelectionModel().select(childNode);
            iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
            tabPanel.getActiveTab().getController().rRecord = me.rRecord;
            tabPanel.getActiveTab().getController().onView2(me.rRecord.get("ORDER_NO"));
        });
    },

    onKeyUp: function (field, event, eOpts) {
        var me = this;
        if (event.getKey() == event.ENTER) {
            switch (field.itemId) {
                case "tfCustName":
                    var win;
                    if (!win) {
                        win = Ext.create("iPlusERP.view.common.window.AddCustomer");
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
                        win.getController().onSetSearchName(field.getValue());
                        win.getController().pSingleFlag = true; //체크박스 추가
                        win.getController().onView();
                    }
                    win.show();

                    break;
                case "tf_Search":
                case "tf_OutputReqName":
                case "searchPurchaseReqNo":
                case "searchOrderNo":
                case "tf_OutputReqNo":
                    var win;
                    me.onView();

                    break;
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : initForm()
     * 내용설명 : 단축키
     *-------------------------------------------------------------------------*/
    initForm: function () {
        var me = this;
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onbeforecheckchange()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onbeforecheckchange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
        var me = this;
        var grid = checkcolumn.view;
        grid.getSelectionModel().select(rowIndex);
        var grid = me.getView().down("#grid_01");
        var sm = grid.getSelectionModel().getSelection()[0];

        if (sm.get("INPUT_FLAG") == "1") {
            //			console.log('INPUT_FLAG true');
            showToast("알림", "입고등록된 품목은 수정이 불가능합니다.");
            return false;
        } else if (sm.get("INSPECT_FLAG") == "1") {
            showToast("알림", "수입검사가 등록된 품목은 수정이 불가능합니다.");
            return false;
        } else {
            return true;
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBeforeEdit()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onBeforeEdit: function (editor, context, eOpts) {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var sm = grid.getSelectionModel().getSelection()[0];

        //		console.log('onBeforeEdit');
        console.log(sm.get("INPUT_FLAG"));

        if (sm.get("INPUT_FLAG") == "1") {
            //			console.log('INPUT_FLAG true');
            showToast("알림", "입고등록된 품목은 수정이 불가능합니다.");
            return false;
        } else if (sm.get("INSPECT_FLAG") == "1") {
            showToast("알림", "수입검사가 등록된 품목은 수정이 불가능합니다.");
            return false;
        } else {
            return true;
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onInit(obj)
     * 내용설명 : 초기값 설정
     *-------------------------------------------------------------------------*/
    onInit: function () {
        var me = this;

        me.onSetCombo_Factory();
        //		me.getView().down('#cboFactory').setValue(gFactoryCode);
        me.onSet_cboStore_WareHouse(); // 창고 콤보
    },

    onSet_cboStore_WareHouse: function () {
        var me = this;

        var store = this.getViewModel().getStore("panelStore_WareHouse_01");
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
     * 이벤트명 : onNew(obj)
     * 내용설명 : 신규
     *-------------------------------------------------------------------------*/
    onNew: function () {
        var me = this;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetCombo_Factory(obj)
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onSetCombo_Factory: function () {
        var me = this;

        var store = this.getViewModel().getStore("cboStore_Factory");
        store.load({
            extraParams: {
                SYS_ID: window.localStorage.getItem("sysId"),
                LANG_CD: window.localStorage.getItem("lang"),
                CODE_ID1: "301", // 사업장 코드
            },
            callback: function (records, operation, success) {
                if (success) {
                    me.getView().down("#cboFactory").setValue(gFactoryCode);
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetCombo_FakeRegType(obj)
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onSetCombo_FakeRegType: function () {
        var me = this;

        var store = this.getViewModel().getStore("cboStore_FakeRegType");
        store.load({
            params: {
                CODE_ID1: "126",
            },
            callback: function (records, operation, success) {
                if (success) {
                    me.getView().down("#cboFakeRegType").setValue(records[0].get("CODE_ID2"));
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onChange()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onChange: function (field, value) {
        var me = this;

        switch (field.itemId) {
            case "tfCustName": {
                if (value.length > 0) {
                    field.getTrigger("search").hide();
                    // field.getTrigger("clear").show();
                } else {
                    field.getTrigger("search").show();
                    // field.getTrigger("clear").hide();

                    me.onRemove_FieldValue(field);
                }
                break;
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onClearTrigger()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onClearTrigger: function (field) {
        var me = this;
        //    	console.log(field.itemId);
        var grid = field.up("grid");
        console.log("**onClearTrigger**");
        switch (field.itemId) {
            case "tfCustName": {
                field.setValue("");
                me.getView().down("#tfCustName").setValue("");
                me.getView().down("#tfCustName").setCodeValue("");
                me.getView().down("#tfCustCode").setValue("");
                field.getTrigger("clear").hide();

                break;
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onOpenWindow()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onOpenWindow: function (c) {
        var me = this;

        //		console.log(c.itemId);

        if (c.itemId == "tfCustName") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.common.window.AddCustomer");
                win.getController().pCtrl = me;
                win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
                win.getController().onSetSearchName(field.getValue());
                win.getController().pSingleFlag = true; //체크박스 추가
                win.getController().onView();
            }
            win.show();
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_CUSTOMER()
     * 내용설명 : 구매처 선택후 세팅
     *-------------------------------------------------------------------------*/
    onSet_CUSTOMER: function (location, record) {
        // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js onItemdblclick에서 호출하는 함수)
        var me = this;

        if (location.xtype == "textfield") {
            me.getView().down("#tfCustCode").setValue(record.get("CUSTOMER_CODE").trim());
            me.getView().down("#tfCustName").setValue(record.get("CUSTOMER_NAME").trim());
        } else {
            var sm = location.getSelectionModel().getSelection()[0];
            sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
            sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
        }
    },
    //	/*-------------------------------------------------------------------------
    //	 * 이벤트명 : onSet_CUSTOMER()
    //	 * 내용설명 : 구매처 선택후 세팅
    //	 *-------------------------------------------------------------------------*/
    //	onSet_Vendor: function(location, record) {
    //		var me = this;
    //
    //		if (location.xtype == 'textfield') {
    //			me.getView().down('#WMA202_tfVendor').setValue(record.get('GETSPOT').trim());
    //			me.getView().down('#WMA202_tfVendor_Addr').setValue(record.get('GETADD').trim());
    //		}
    //	},
    /*-------------------------------------------------------------------------
     * 이벤트명 : onExcel()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onExcel: function () {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();
        var val = getServerDateSync();
        var sDuymd = Ext.util.Format.date(val, "Ymd");

        //		console.log(sDuymd);
        if (store.getCount() > 0) {
            grid.saveDocumentAs({
                type: "xlsx",
                title: "입고현황_" + sDuymd,
                fileName: sDuymd + "_입고현황.xlsx",
                includeSummary: true,
            });
        } else {
            showToast("알림", "조회된 내용이 없습니다.");
            return;
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView: function () {
        var me = this;

        //		console.log('조회시작');
        var grid = me.getView().down("#grid_01");
        var store = this.getViewModel().getStore("store_01");

        var FACTORY_CODE = gFactoryCode; //me.getView().down('#cboFactoryWMA213_VW').getValue();
        var MATERIAL_NAME = me.getView().down("#tf_Search").getValue();
        var FROM_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
        var TO_DATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
        var CUSTOMER_CODE = me.getView().down("#tfCustName").getCodeValue();
        var WAREHOUSE_CODE = me.getView().down("#cbo_WareHouse_Out").getValue().toString();
        var ORDER_NO = me.getView().down("#searchOrderNo").getValue();
        var PURCHASE_REQ_NO = me.getView().down("#searchPurchaseReqNo").getValue();
        var PLANT_CODE = me.getView().down("#cboPlant").getValue().toString();

        store.load({
            params: {
                FACTORY_CODE: FACTORY_CODE,
                MATERIAL_NAME: MATERIAL_NAME,
                FROM_DATE: FROM_DATE,
                TO_DATE: TO_DATE,
                CUSTOMER_CODE: CUSTOMER_CODE,
                INPUT_NO: "",
                ORDER_NO: ORDER_NO,
                PURCHASE_REQ_NO: PURCHASE_REQ_NO,
                OPMAN_CODE: gUserId,
                WAREHOUSE_CODE: WAREHOUSE_CODE,
                PLANT_CODE: PLANT_CODE,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        //						console.log('자료없음');
                        return;
                    } else {
                        //						console.log('성공');
                    }
                } else {
                    //					console.log('조회실패');
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onEdit()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onEdit: function (editor, context, eOpts) {
        var me = this;
        //		console.log(context.grid.itemId);

        if (context.grid.itemId == "grid_01") {
            //			console.log('aaa : ' + context.record.get('INSPECT_CONF_FLAG'));
            //			console.log('bbb : ' + context.record.get('INSPECT_FLAG'));
            if (context.record.get("INSPECT_FLAG") == false && context.record.get("INSPECT_CONF_FLAG") == false) {
                if (context.field == "FAKE_INPUT_QTY" || context.field == "FAKE_INPUT_UPRICE") {
                    var qty = context.record.get("FAKE_INPUT_QTY");
                    var uprice = context.record.get("FAKE_INPUT_UPRICE");

                    //					console.log(qty);
                    //					console.log(uprice);
                    context.record.set("FAKE_INPUT_AMOUNT", qty * uprice);

                    context.record.set("CHECK_FLAG", true);
                }
            } else {
                if (context.record.get("INSPECT_FLAG") == true) {
                    showToast("알림", "수입검사가 진행된 건입니다.");
                    return;
                }
                if (context.record.get("INPUT_CONF_FLAG") == true) {
                    showToast("알림", "입고검사가 진행된 건입니다.");
                    return;
                }
            }
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onRegCheck()
     * 내용설명 : 저장시 유효성 검사
     *-------------------------------------------------------------------------*/
    onRegCheck: function (grid) {
        //유효성 검사
        var me = this;
        var chkCnt = 0;

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.get("CHECK_FLAG") == "1") {
                if (record.get("FAKE_INPUT_QTY") == 0) {
                    showToast("알림", "가입고 수량이 0입니다.");
                    isThere = false;
                    return;
                }

                chkCnt++;
            }
        }

        if (chkCnt == 0) {
            isThere = false;
            showToast("알림", "처리할 가입고건을 선택하여 주십시요.");
            return;
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onReg()
     * 내용설명 : 저장
     *-------------------------------------------------------------------------*/
    onReg: function () {
        var me = this;

        //		var FAKE_INPUT_DATE = Ext.util.Format.date(me.getView().down('#dtFakeInpupDate').getValue(), 'Ymd');
        //		var store_01 = Ext.getStore('common.store_Function');
        //		store.load({
        //			url: Ext.manifest.api_url + '/com/common/jvStoreMax_MainNo',
        //			params: {
        //				TABLE : 'TLT101',
        //	        	 MAIN_COLUMN : 'SYSTEM_LOT_NO',
        //	        	 DATE : FAKE_INPUT_DATE
        //			},
        //			callback: function(records, op, success) {
        //				if (success) {
        //
        //				}else{
        //					return
        //				}
        //			}
        //		});

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();

        //유효성검사
        isThere = true;
        me.onRegCheck(grid);
        if (!isThere) {
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            if (record.dirty) {
                //				console.log(i);
                record.set(
                    "FAKE_INPUT_DATE",
                    Ext.util.Format.date(me.getView().down("#dtFakeInpupDate").getValue(), "Ymd")
                );
                record.set("OPMAN_CODE", gUserId);
                record.set("EMP_CODE", gUserId);
                record.set("DEPT_CODE", gDeptCode);
                record.set("IRU", "IU");
            }
        }

        store.sync({
            success: function () {
                showToast("알림", "저장이 완료 되었습니다");
                //				console.log('store.sync');
                return;
            },
            callback: function () {
                store.reload();
                return;
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onRowCopy()
     * 내용설명 : 분할
     *-------------------------------------------------------------------------*/
    onRowCopy: function (grid, rowIndex, colIndex) {
        var me = this;

        grid.getSelectionModel().select(rowIndex);

        var data = grid.getSelectionModel().getSelection()[0];
        var store = grid.getStore();

        //		var form = me.getView().down('#form_Main').getForm();

        var grid_Material = me.getView().down("#grid_01");
        var sm = grid_Material.getSelectionModel().getSelection()[0];

        //		if (Number(data.get('REVISION_SEQ')) != Number(sm.get('REVISION_SEQ'))) {
        //			return;
        //		}
        var record = {
            //조회쿼리 기준으로 세팅함.
            FACTORY_CODE: sm.get("FACTORY_CODE"),
            ORDER_NO: sm.get("ORDER_NO"),
            ORDER_SEQNO: sm.get("ORDER_SEQNO"),
            CUSTOMER_CODE: sm.get("CUSTOMER_CODE"),
            ORDER_DATE: sm.get("ORDER_DATE"),
            ORDER_EMP_NAME: sm.get("ORDER_EMP_NAME"),
            STATUS_GBN: sm.get("STATUS_GBN"),
            CUSTOMER_NAME: sm.get("CUSTOMER_NAME"),
            MATERIAL_CODE: sm.get("MATERIAL_CODE"),
            MATERIAL_NAME: sm.get("MATERIAL_NAME"),
            MATERIAL_SPEC: sm.get("MATERIAL_SPEC"),
            MANUFACTORY: sm.get("MANUFACTORY"),
            PART_NO: sm.get("PART_NO"),
            LOT_FLAG: sm.get("LOT_FLAG"),
            UNIT_NAME: sm.get("UNIT_NAME"),
            ORDER_QTY: sm.get("ORDER_QTY"),
            UNIT_QTY: sm.get("UNIT_QTY"),
            DELIVERY_DATE: sm.get("DELIVERY_DATE"),
            FAKE_INPUT_QTY: Number(sm.get("FAKE_INPUT_QTY")) / 2,
            FAKE_INPUT_UPRICE: sm.get("FAKE_INPUT_UPRICE"),
            FAKE_INPUT_AMOUNT: Number(sm.get("FAKE_INPUT_AMOUNT")) / 2,
            ORDER_UPRICE: sm.get("ORDER_UPRICE"),
            ORDER_AMOUNT: sm.get("ORDER_AMOUNT"),
            WAREHOUSE_CODE: sm.get("WAREHOUSE_CODE"),
            WAREHOUSE_NAME: sm.get("WAREHOUSE_NAME"),
            USE_CODE: sm.get("USE_CODE"),
            USE_NAME: sm.get("USE_NAME"),
            ACDFNM: sm.get("ACDFNM"),
            T_ORDER_NO: sm.get("T_ORDER_NO"),
            T_ORDER_HISTNO: sm.get("T_ORDER_HISTNO"),
            T_ORDER_SEQNO: sm.get("T_ORDER_SEQNO"),
            T_ORDER_ORIGIN_FLAG: sm.get("T_ORDER_ORIGIN_FLAG"),
            T_ITEM_CODE: sm.get("T_ITEM_CODE"),
            T_ITEM_NAME: sm.get("T_ITEM_NAME"),
            CF_FLAG: sm.get("CF_FLAG"),
            DRAWING_NO: sm.get("DRAWING_NO"),
            ADV_PAY: sm.get("ADV_PAY"),
            PLANT_CODE: sm.get("PLANT_CODE"),
            PLANT_NAME: sm.get("PLANT_NAME"),
            PURCHASE_REQ_NO: sm.get("PURCHASE_REQ_NO"),
            NGD_QTY: sm.get("NGD_QTY"),
            OUT_MAT_CNT: sm.get("OUT_MAT_CNT"),
            INSPECTFLAG: sm.get("INSPECTFLAG"),
            CURRENCY_CODE: sm.get("CURRENCY_CODE"),
            CURRENCY_RATE: sm.get("CURRENCY_RATE"),
            CODE_NAME_FULL: sm.get("CODE_NAME_FULL"),
            ORDER_FUPRICE: sm.get("ORDER_FUPRICE"),
            REMARK: sm.get("REMARK"),
            FAKE_INPUT_NO: sm.get("FAKE_INPUT_NO"),
            FAKE_INPUT_SEQNO: sm.get("FAKE_INPUT_SEQNO"),
            FAKE_FLAG: sm.get("FAKE_FLAG"),
            INSPECT_CONF_FLAG: sm.get("INSPECT_CONF_FLAG"),
            INPUT_FLAG: sm.get("INPUT_FLAG"),

            EXPIRE_DATE: sm.get("EXPIRE_DATE"),
            MANUFACTURE_DATE: sm.get("MANUFACTURE_DATE"),
            SYSTEM_LOT_NO: "",
            VIEW_LOT_NO: "",
        };

        store.insert(rowIndex + 1, record);

        //		onCellEditFocus2(rowIndex+1, 6, grid.ownerGrid);

        //		store.each(function(record, index) {
        //
        //			record.set('OPMAN_CODE', gUserId);
        //			record.set('IUD', 'IU');
        //
        //		});
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onDelete()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onDelete: function () {
        var me = this;
        var isThare = false;

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();

        isThere = false;
        isThere = false;
        store.each(function (record) {
            if (record.get("CHECK_FLAG")) {
                isThere = true;
                return;
            }
        });

        if (!isThere) {
            showToast("알림", "삭제할 대상을 선택하세요.");
            return;
        }

        //실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
        store.each(function (record) {
            if (record.get("CHECK_FLAG")) {
                record.set("FACTORY_CODE", gFactoryCode);
                record.set("IRU", "D");

                store.remove(record);
            }
        });

        store.sync({
            params: {
                IRU: "D",
            },
            success: function () {
                showToast("알림", "삭제가 완료 되었습니다.");
                return;
            },
            callback: function () {
                store.reload();
                return;
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onClearTrigger()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onClearTrigger: function (field) {
        var me = this;

        var grid = field.up("grid");

        switch (field.itemId) {
            case "tfCustName": {
                me.onRemove_FieldValue(field);
                break;
            }
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onRemove_FieldValue()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onRemove_FieldValue: function (field) {
        var me = this;
        console.log("**onRemove_FieldValue**");
        if (field.itemId == "tfCustName") {
            me.getView().down("#tfCustCode").setValue("");
            me.getView().down("#tfCustName").setValue("");
            me.getView().down("#tfCustName").setCodeValue("");
        }
        field.setValue("");
    },

    onSetSingleCustomer: function (field, pRecord) {
        var me = this;

        field.setValue(pRecord.get("CUSTOMER_NAME")); //
        field.setCodeValue(pRecord.get("CUSTOMER_CODE"));
    },
});
