Ext.define("iPlusERP.controller.CO.WCO300.WCO302_CT", {
    extend: "Ext.app.ViewController",

    alias: "controller.WCO302_CT",

    rSelect: 0,
    rSelectMaterial: "",
    imageCnt: 0,
    NAMES: [],
    SIZES: [],
    TYPES: [],
    arrayDocu: "",

    init: function () {
        this.control({
            WCO302_VW: {
                //					beforeclose: this.onBeforeClose
            },
            "WCO302_VW fieldset textfield": {
                keypress: this.onKeyPress,
                change: this.onChange,
            },
            "WCO302_VW #grid_01": {
                select: this.onSelect,
            },
            "WCO302_VW #grid_Docu": {
                cellclick: this.onCellClick,
            },
            "WCO302_VW combo": {
                select: this.onSelect_Combo,
                change: this.onChange,
            },
            "WCO302_VW button": {
                click: this.onBtnClick,
            },
            "WCO302_VW form numberfield": {
                focusleave: this.onFocusleave,
            },
            "WCO302_VW form checkboxfield": {
                change: this.onChange,
            },
            "WCO302_VW form fieldset textfield": {
                keydown: this.onKeyDown,
                change: this.onChange,
            },
            "WCO302_VW textfield": {
                specialkey: this.onKeyPress,
            },
        });

        this.onSetCombo01(); // 계정
        this.onSetCombo02(); // 대분류
        this.onSetCombo07(); // 대분류

        //		onSetCommonCombo(this, 'storeCombo_05', '125'); // 사용구분
        //		onSetCommonCombo(this, 'storeCombo_10', '134'); // 생산부서
        //		onSetCommonCombo(this, 'storeCombo_11', '161'); // 보관방법
        //		onSetCommonCombo(this, 'storeCombo_12', '162'); // 계량구분
        //		onSetCommonCombo(this, 'storeCombo_13', '106'); // 단위
        //		onSetCommonCombo(this, 'cboStore_QCCM_KIND', '316'); // 공통분류
        //		onSetCommonCombo(this, 'cboStore_ITEM_GROUP', '111'); // 품목구분
        //		onSetCommonCombo(this, 'cboStore_SearchGubun', '128'); // 조회구분
        //		onSetCommonCombo(this, 'cboStore_Plant', '132'); // 사업장
        //		onSetCommonCombo2(this, 'cboStore_INTER_LOCK_GBN_CODE', '171', '001'); // 등록업무

        this.onSet_FieldValue();
        this.onSet_BeginValue();

        var me = this;
        me.getView().down("#segBtn01").setStyle({ backgroundColor: "#FF0000", color: "#fff" });
        me.getView().down("#segBtn02").setStyle({ backgroundColor: "#93AFD1", color: "#fff" });
        me.getView().down("#segBtn03").setStyle({ backgroundColor: "#1DDB16", color: "#fff" });
    },

    onSet_FieldValue: function () {
        var me = this;

        me.getView().down("#combo_05").setValue("0");
        // me.getView().down('#cbf_PLANT').setValue(gPlantCode);
    },

    onSet_BeginValue: function () {
        var me = this;

        var form = me.getView().down("#form_Detail");

        form.getForm().findField("PLANT_CODE").setValue(gPlantCode);
        form.getForm().findField("PLANT_CODE").originalValue = gPlantCode;
        // form.getForm().findField('PLANT_NAME').setValue(gPlantName);
        // form.getForm().findField('PLANT_NAME').originalValue = gPlantName;

        // 폼의 최초 세팅값을 다시 설정함.
        var fields = form.getForm().getFields().items;
        Ext.each(fields, function (field) {
            field.beginValue = field.originalValue;
            field.dirtyCls = "fieldDirtyCls01";
        });
    },

    onKeyPress: function (textfield, event, options) {
        var me = this;

        switch (textfield.itemId) {
            case "combo_01":
            case "combo_02":
            case "combo_03":
            case "combo_04":
            case "combo_05": {
                // case 'tf_Search': {
                if (event.getKey() == event.ENTER) {
                    this.onView();
                }
                break;
            }
        }
    },

    onSetCombo01: function () {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_01");
        store.load({
            params: {
                TAC_CODE: "A0401",
                DR_CR_FLAG: "0",
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo02: function () {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_02");
        store.load({
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo03: function (ITEM_KIND1) {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_03");
        store.load({
            params: {
                ITEM_KIND1: ITEM_KIND1,
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo04: function (ITEM_KIND1, ITEM_KIND2) {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_04");
        store.load({
            params: {
                ITEM_KIND1: ITEM_KIND1,
                ITEM_KIND2: ITEM_KIND2,
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo07: function () {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_07");
        store.load({
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo08: function (ITEM_KIND1) {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_08");
        store.load({
            params: {
                ITEM_KIND1: ITEM_KIND1,
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo09: function (ITEM_KIND1, ITEM_KIND2) {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_09");
        store.load({
            params: {
                ITEM_KIND1: ITEM_KIND1,
                ITEM_KIND2: ITEM_KIND2,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length > 0) {
                        me.getView().down("#combo_09").setValue(store.getAt(0));
                    }
                }
            },
        });
    },

    onNew: function () {
        var me = this;

        var grid = me.getView().down("#grid_01");
        grid.getSelectionModel().deselect(me.rSelect);

        me.rSelect = 0;
        me.rSelectMaterial = "";

        var form = me.getView().down("#form_Detail");

        // 폼의 최초 세팅값을 다시 설정함.
        var fields = form.getForm().getFields().items;
        Ext.each(fields, function (field) {
            field.originalValue = field.beginValue;
        });

        form.reset(); // 세부정보 폼 초기화
        me.getView().down("#form_Docu").reset(); // 첨부파일 폼 초기화
        me.getView().down("#form_Docu").setTitle("첨부파일");
        me.getView().down("#form_InterLock").reset(); // 인터락 폼 초기화
        me.getView().down("#form_InterLock").setTitle("InterLock");

        var tabpanel = me.getView().down("tabpanel");
        tabpanel.setActiveTab(0);
        for (var i = 0; i < tabpanel.items.length; i++) {
            var tabs = tabpanel.items.items[i];
            tabs.setDisabled(i != 0);
        }

        me.getViewModel().getStore("gridStore_InterLockStatus").removeAll(); // 인터락 상태 그리드 초기화
        me.getViewModel().getStore("gridStore_InterLock").removeAll(); // 인터락 상태 그리드 초기화
        me.getViewModel().getStore("gridStore_Customer").removeAll(); // 인터락 상태 그리드 초기화
        me.getViewModel().getStore("gridStore_Docu").removeAll(); // 첨부파일 그리드 초기화

        var imagePanel = me.getView().lookup("imagePanel");
        imagePanel.addTool({
            xtype: "displayfield",
            margin: "0 5 -8 0",
            value: '<span style="color:#fff">최적 사이즈 300px X 300px</span>',
        });
        var items = [];

        imagePanel.removeAll();
        items.push({
            xtype: "image",
            itemId: "card01-0",
            src: "resources/images/default_item_image1.png",
            style: "border:1px solid #d0d0d0; background:#fff;",
            width: 300,
            height: 300,
        });
        imagePanel.add(items);
    },

    onSetView: function (materialCode) {
        var me = this;

        me.getView().down("#tf_Search").setValue(materialCode);

        me.onView();
    },

    onView: function () {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var store = this.getViewModel().getStore("store_01");

        store.load({
            params: {
                MATERIAL_FLAG: me.getView().down("#combo_01").getValue(),
                MATERIAL_CODE: "",
                MATERIAL_NAME: "",
                MATERIAL_SPEC: "",
                ITEM_KIND1: me.getView().down("#combo_02").getValue() ? me.getView().down("#combo_02").getValue() : "",
                ITEM_KIND2: me.getView().down("#combo_03").getValue() ? me.getView().down("#combo_03").getValue() : "",
                ITEM_KIND3: me.getView().down("#combo_04").getValue() ? me.getView().down("#combo_04").getValue() : "",
                USE_FLAG: me.getView().down("#combo_05").getValue() ? me.getView().down("#combo_05").getValue() : "",
                SEARCH_GUBUN: me.getView().down("#cbo_SearchGubun").getValue()
                    ? me.getView().down("#cbo_SearchGubun").getValue()
                    : "0",
                SEARCH_NAME: me.getView().down("#tf_Search").getValue(),
                PLANT_CODE: me.getView().down("#cbf_PLANT").getValue()
                    ? me.getView().down("#cbf_PLANT").getValue().toString()
                    : "",
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    store.sorters.clear();

                    var record = store.findRecord("MATERIAL_CODE", me.rSelectMaterial);
                    if (record) {
                        me.rSelect = store.indexOf(record);
                    } else {
                        me.rSelect = 0;
                    }

                    grid.getView().refresh();
                    // grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
                    grid.getView().focusRow(me.rSelect);
                    grid.getSelectionModel().select(me.rSelect);
                }
            },
        });
    },

    onView2: function (materialCode) {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var store = this.getViewModel().getStore("store_01");

        store.load({
            params: {
                MATERIAL_FLAG: "",
                MATERIAL_CODE: materialCode,
                MATERIAL_NAME: "",
                MATERIAL_SPEC: "",
                ITEM_KIND1: "",
                ITEM_KIND2: "",
                ITEM_KIND3: "",
                USE_FLAG: "",
                SEARCH_GUBUN: "0",
                PLANT_CODE: "",
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    store.sorters.clear();

                    var record = store.findRecord("MATERIAL_CODE", me.rSelectMaterial);
                    if (record) {
                        me.rSelect = store.indexOf(record);
                    } else {
                        me.rSelect = 0;
                    }

                    grid.getView().refresh();
                    grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
                    grid.getView().focusRow(me.rSelect);
                    grid.getSelectionModel().select(me.rSelect);
                }
            },
        });
    },

    onReg: function () {
        var me = this;

        var form = me.getView().down("#form_Detail").getForm(),
            values = form.getFieldValues();

        if (!form.isDirty()) {
            Ext.Msg.alert("알림", "변경된 내역이 없습니다.");
            return;
        }

        console.log("전송되는 폼 데이터1 (form.getValues()): ", values);
        if (form.isValid()) {
            if (form.isDirty()) {
                if (values.DELETE_FLAG == "0") {
                    if (
                        me.onOverlap_Material(
                            values.MATERIAL_CODE,
                            values.MATERIAL_NAME,
                            values.MATERIAL_SPEC,
                            values.PART_NO,
                            values.MATERIAL_FLAG,
                            "",
                            0,
                            0,
                        )
                    ) {
                        Ext.Msg.alert("알림", "이미 등록된 제품[" + values.MATERIAL_NAME + "]입니다.");
                        return;
                    }
                }
            }
            console.log("전송되는 폼 데이터2 (form.getValues()): ", form.getValues());
            Ext.MessageBox.show({
                title: replaceLocale(TITLE_INFO),
                msg: replaceLocale(MESSAGE_REG_QUESTION),
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.INFO,
                fn: function (msg) {
                    if (msg == "yes") {
                        form.submit({
                            url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_IUD",
                            params: {
                                EMPLOYEE_NO: gUserId,
                                SERVICE_MATERIAL_FLAG: values.SERVICE_MATERIAL_FLAG,
                                NOT_PUR_FLAG: values.NOT_PUR_FLAG ? "1" : "0",
                                IUD: "IU",
                            },
                            waitMsg: "제품 저장중...",
                            success: function (fp, res) {
                                var obj = JSON.parse(res.response.responseText);

                                showToast("알림", "저장 하였습니다.");
                                me.rSelectMaterial = obj.MATERIAL_CODE;

                                if (values.DELETE_FLAG != "0") {
                                    me.onNew();
                                }
                                me.onView(me.rSelectMaterial);
                            },
                            failure: function (response, request) {
                                Ext.Msg.alert(
                                    "시스템",
                                    "제품을 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.",
                                );
                            },
                        });
                    }
                },
            });
        }
    },

    onDelete: function () {
        var me = this;

        var form = me.getView().down("#form_Detail").getForm(),
            values = form.getFieldValues();

        if (form.isValid()) {
            Ext.MessageBox.show({
                title: "알림",
                msg:
                    '이 제품을 삭제하시겠습니까? <br><i class="fa fa-file-o" aria-hidden="true" style="padding:10px 0 0 0;font-size:14px;"></i>&nbsp' +
                    values.MATERIAL_NAME,
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.WARNING,
                buttonText: {
                    yes: "예(Y)",
                    no: "아니요(N)",
                },
                fn: function (btn) {
                    if (btn == "yes") {
                        form.submit({
                            url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_IUD",
                            params: {
                                EMPLOYEE_NO: gUserId,
                                SERVICE_MATERIAL_FLAG: values.SERVICE_MATERIAL_FLAG,
                                NOT_PUR_FLAG: values.NOT_PUR_FLAG ? "1" : "0",
                                IUD: "D",
                            },
                            waitMsg: "제품 삭제중...",
                            success: function (fp, res) {
                                showToast("알림", "삭제 하였습니다.");
                                me.onNew();
                                me.onView();
                            },
                            failure: function (response, request) {
                                Ext.Msg.alert(
                                    "시스템",
                                    "제품을 삭제하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.",
                                );
                            },
                        });
                    }
                },
            });
        }
    },

    onSelect_Combo: function (field, record) {
        var me = this;

        switch (field.itemId) {
            case "combo_07": {
                // 대분류
                me.getView().down("#combo_08").setValue(null);
                me.getView().down("#combo_09").setValue(null);
                me.onSetCombo08(field.getValue());
                break;
            }
            case "combo_08": {
                // 중분류
                me.getView().down("#combo_09").setValue(null);
                me.onSetCombo09(me.getView().down("#combo_07").getValue(), field.getValue());
                break;
            }
            case "cboINTER_LOCK_GBN_CODE": {
                // 등록업무
                me.onChkInterLock(field);
                break;
            }
        }
    },

    onChange: function (field, record) {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();
        var fValue = field.getValue();

        switch (field.itemId) {
            case "combo_02": {
                // 대분류
                // field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
                me.getView().down("#combo_03").setValue(null);
                me.getView().down("#combo_04").setValue(null);
                me.onSetCombo03(field.getValue());
                break;
            }
            case "combo_03": {
                // 중분류
                // field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
                me.getView().down("#combo_04").setValue(null);
                me.onSetCombo04(me.getView().down("#combo_02").getValue(), field.getValue());
                break;
            }
            // case 'tf_Search': {
            //     // 통합검색
            //     field.getTrigger('clear')[fValue && fValue.length > 0 ? 'show' : 'hide']();
            //     break;
            // }
            case "cbo_SearchGubun": // 조회구분
            case "combo_01": // 품목계정
            case "combo_04": // 소분류
            case "combo_05": {
                // 사용구분
                // field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
                break;
            }
        }

        switch (field.name) {
            case "BOXING_MACHINE": // 포장설비
            case "CAP": // 캡
            case "MASH_NET": // 매쉬망
            case "BOXING_TYPE": // 박스종류
            case "PACKING_PAPER_KIND": {
                // 포장지종류
                field.getTrigger("search")[field.getValue() ? "hide" : "show"]();
                field.getTrigger("clear")[field.getValue() ? "show" : "hide"]();
                break;
            }
            case "ITEM_GROUP_FLAG": {
                // 품군여부
                var form = field.up("form").getForm();
                if (fValue) {
                    form.findField("ITEM_GROUP_CODE").setValue("");
                    form.findField("ITEM_GROUP_NAME").setValue("");
                    form.findField("ITEM_GROUP_NAME").allowBlank = true;
                } else {
                    form.findField("ITEM_GROUP_NAME").allowBlank = false;
                }
                break;
            }
            case "ITEM_GROUP_NAME": {
                // 품군품목코드
                var form = field.up("form").getForm();
                //				field.getTrigger('search')[(field.getValue()) ? 'hide' : 'show']();
                //				field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
                if (fValue.length > 0) {
                    form.findField("ITEM_GROUP_FLAG").setValue(false);
                }
                break;
            }
        }
    },

    filterStore: function (field, value, store) {
        var me = this;

        store.clearFilter();
        if (!!value) {
            var filters = [
                new Ext.util.Filter({
                    filterFn: function (item) {
                        return (
                            item.get("MATERIAL_CODE").toLowerCase().indexOf(value.toLowerCase()) > -1 ||
                            item.get("MATERIAL_NAME").toLowerCase().indexOf(value.toLowerCase()) > -1 ||
                            item.get("MATERIAL_SPEC").toLowerCase().indexOf(value.toLowerCase()) > -1
                        );
                    },
                }),
            ];
            store.filter(filters);
        }
    },

    onRenderer: function (value, meta, record) {
        var me = this;

        var searchString = me.getView().down("#tf_Search").getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
    },

    strMarkRedPlus: function (search, subject) {
        if (regExp_escape(search)) {
            return subject;
        }

        return subject.replace(new RegExp("(" + search + ")", "gi"), "<span style='color:red;'><b>$1</b></span>");
    },

    onClearTriggerClick: function (field) {
        var me = this;

        field.setValue("");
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

            me.onInsertTCO403H_02(view, record, url); // 열람이력
        }
    },

    onInsertTCO403H_02: function (view, record, url) {
        var me = this;

        var store = view.getStore();

        var myObj = {
            MATERIAL_CODE: record.get("MATERIAL_CODE").trim(),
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
            url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_04_IUD2",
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

    onSelect: function (grid, record, index, eOpts) {
        var me = this;

        me.rSelect = index;
        me.rSelectMaterial = record.get("MATERIAL_CODE");

        var tabpanel = me.getView().down("tabpanel");

        for (var i = 0; i < tabpanel.items.length; i++) {
            var tabs = tabpanel.items.items[i];
            tabs.setDisabled(false);
        }

        me.getView().down("#form_InterLock").reset(); // 인터락 폼 초기화
        me.getView().down("#segBtn01").setDisabled(false);
        me.getView().down("#segBtn02").setDisabled(false);
        me.getView().down("#segBtn03").setDisabled(false);
        me.getView().down("segmentedbutton").setValue(0);

        me.onAllCombo(record); // 대,중,소 콤보 세팅
        me.onSetImage(record); // 제품 이미지 세팅
        me.onView_InterLockStatus(record); // 인터락 상태 조회
        //		me.onView_Customer(record); // 등록 거래처 조회
        me.onView_InterLock(record); // 인터락 조회
        me.onLsb_GetDocuInfo(me.rSelectMaterial); // 첨부파일 조회
    },

    onAllCombo: function (record) {
        var me = this;

        var store = me.getViewModel().getStore("storeCombo_08");
        store.load({
            params: {
                ITEM_KIND1: record.get("ITEM_KIND1"),
            },
            callback: function (records, op, success) {
                if (success) {
                    var store = me.getViewModel().getStore("storeCombo_09");
                    store.load({
                        params: {
                            ITEM_KIND1: record.get("ITEM_KIND1"),
                            ITEM_KIND2: record.get("ITEM_KIND2"),
                        },
                        callback: function (records, op, success) {
                            if (success) {
                                var form = me.getView().down("#form_Detail");
                                form.getForm().loadRecord(record);
                            }
                        },
                    });
                }
            },
        });
    },

    onSetImage: function (record) {
        var me = this;

        var imagePanel = me.getView().lookup("imagePanel");
        var items = [];

        imagePanel.removeAll();

        var store = this.getViewModel().getStore("store_02");
        store.load({
            params: {
                MATERIAL_CODE: record.get("MATERIAL_CODE").trim(),
            },
            callback: function (records, op, success) {
                if (success) {
                    imagePanel.down("#card-prev").setDisabled(true);
                    imagePanel.down("#card-next").setDisabled(true);

                    if (records.length == 0) {
                        items.push({
                            xtype: "image",
                            itemId: "card01-0",
                            src: "resources/images/default_item_image1.png",
                            style: "border:1px solid #d0d0d0; background:#fff;",
                            width: 300,
                            height: 300,
                        });
                        imagePanel.add(items);
                        return;
                    }

                    if (records.length > 1) {
                        imagePanel.down("#card-next").setDisabled(false);
                    }

                    me.imageCnt = records.length;

                    for (var i = 0; i < records.length; i++) {
                        var record = records[i];

                        items.push({
                            xtype: "image",
                            itemId: "card01-" + i,
                            src: materialUrl + record.get("MATERIAL_CODE").trim() + "_" + record.get("IMAGE_SEQ"),
                            style: "border:1px solid #d0d0d0; background:#fff;",
                            width: 300,
                            height: 300,
                        });
                    }

                    imagePanel.add(items);
                }
            },
        });
    },

    onView_InterLockStatus: function (record) {
        var me = this;

        var store = this.getViewModel().getStore("gridStore_InterLockStatus");
        store.load({
            params: {
                MATERIAL_CODE: record.get("MATERIAL_CODE").trim(),
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onView_Customer: function (record) {
        var me = this;

        var grid = this.getView().down("#grid_Customer");
        var store = this.getViewModel().getStore("gridStore_Customer");
        store.load({
            params: {
                MATERIAL_CODE: record.get("MATERIAL_CODE").trim(),
                OPMAN_CODE: gUserId,
            },
            callback: function (records, op, success) {
                if (success) {
                    grid.setTitle(records.length == 0 ? "거래처 등록" : "거래처 등록(" + records.length + ")");
                }
            },
        });
    },

    onView_InterLock: function (record) {
        var me = this;

        var form = me.getView().down("#form_InterLock");
        var store = this.getViewModel().getStore("gridStore_InterLock");
        store.load({
            params: {
                MATERIAL_CODE: record.get("MATERIAL_CODE").trim(),
            },
            callback: function (records, op, success) {
                if (success) {
                    form.setTitle(records.length == 0 ? "InterLock" : "InterLock(" + records.length + ")");
                }
            },
        });
    },

    onLsb_GetDocuInfo: function (MATERIAL_CODE) {
        var me = this;

        var form = me.getView().down("#form_Docu");
        var store = this.getViewModel().getStore("gridStore_Docu");
        store.load({
            params: {
                MATERIAL_CODE: MATERIAL_CODE,
                EMP_CODE: gUserId,
            },
            callback: function (records, op, success) {
                if (success) {
                    form.setTitle(records.length == 0 ? "첨부파일" : "첨부파일(" + records.length + ")");
                }
            },
        });
    },

    onCreateImage: function (btn) {
        var me = this;

        var MATERIAL_CODE = me.getView().down("#MATERIAL_CODE").getValue().trim();
        if (MATERIAL_CODE == "") {
            Ext.Msg.alert("알림", "제품을 먼저 등록 후 이미지를 등록하세요.");
            return;
        }

        var win;
        if (!win) {
            win = Ext.create("iPlusERP.view.CO.WCO300.WCO302_WIN01");
            win.getController().pCtrl = me;
            win.getController().pLocation = me.getView().lookup("imagePanel");
            win.getController().pParam1 = MATERIAL_CODE;
            win.getController().pParam2 = "";
            win.getController().onView();
            win.on("close", function () {
                me.onView();
            });
        }
        win.show();
    },

    showNext: function () {
        this.doCardNavigation(1);
    },

    showPrevious: function (btn) {
        this.doCardNavigation(-1);
    },

    doCardNavigation: function (incr) {
        var me = this;

        var imagePanel = me.getView().lookup("imagePanel");
        var l = imagePanel.getLayout();
        var i = l.activeItem.itemId.split("card01-")[1];
        var next = parseInt(i, 10) + incr;
        l.setActiveItem(next);

        imagePanel.down("#card-prev").setDisabled(next === 0);
        imagePanel.down("#card-next").setDisabled(next === me.imageCnt - 1);
    },

    onChkInterLock: function (combo) {
        var me = this;

        var grid = combo.up("grid");

        me.getView().down("#segBtn01").setDisabled(false);
        me.getView().down("#segBtn02").setDisabled(true);
        me.getView().down("#segBtn03").setDisabled(false);
        me.getView().down("segmentedbutton").setValue(0);

        if (combo.getValue() == "001") {
            me.onChkInterLockFlag(grid, "001");
        } else if (combo.getValue() == "002") {
            me.onChkInterLockFlag(grid, "002");
        }
    },

    onChkInterLockFlag: function (grid, gubun) {
        var me = this;

        var store = this.getViewModel().getStore("gridStore_InterLockStatus");
        store.each(function (record) {
            if (record.get("INTER_LOCK_GBN_CODE") == gubun) {
                if (record.get("INTER_LOCK_FLAG") == "0") {
                    me.getView().down("#segBtn01").setDisabled(false);
                    me.getView().down("#segBtn01").setStyle({ backgroundColor: "#FF0000", color: "#fff" });
                    me.getView().down("#segBtn02").setDisabled(true);
                    me.getView().down("#segBtn02").setStyle({ backgroundColor: "#93AFD1", color: "#fff" });
                    me.getView().down("#segBtn03").setDisabled(false);
                    me.getView().down("#segBtn03").setStyle({ backgroundColor: "#1DDB16", color: "#fff" });
                } else if (record.get("INTER_LOCK_FLAG") == "1") {
                    me.getView().down("#segBtn01").setDisabled(true);
                    me.getView().down("#segBtn01").setStyle({ backgroundColor: "#FF0000", color: "#fff" });
                    me.getView().down("#segBtn02").setDisabled(false);
                    me.getView().down("#segBtn02").setStyle({ backgroundColor: "#93AFD1", color: "#fff" });
                    me.getView().down("#segBtn03").setDisabled(true);
                    me.getView().down("#segBtn03").setStyle({ backgroundColor: "#1DDB16", color: "#fff" });
                } else if (record.get("INTER_LOCK_FLAG") == "2") {
                    me.getView().down("#segBtn01").setDisabled(false);
                    me.getView().down("#segBtn01").setStyle({ backgroundColor: "#FF0000", color: "#fff" });
                    me.getView().down("#segBtn02").setDisabled(false);
                    me.getView().down("#segBtn02").setStyle({ backgroundColor: "#93AFD1", color: "#fff" });
                    me.getView().down("#segBtn03").setDisabled(true);
                    me.getView().down("#segBtn03").setStyle({ backgroundColor: "#1DDB16", color: "#fff" });
                }

                me.getView()
                    .down("segmentedbutton")
                    .setValue(Number(record.get("INTER_LOCK_FLAG")) == 0 ? 0 : 1);
            }
        });
    },

    onBtnClick: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case "btn_Apply":
            case "btn_Apply2":
            case "btn_Apply3":
            case "btn_Apply4": {
                me.onBtn_Menu_Click(btn); // 날짜 적용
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
            case "btn_OptionApply2": {
                me.onView_OptionField2(btn); // 선택사항 적용
                break;
            }
            case "btn_OptionReset2": {
                me.onReset_OptionField2(btn); // 선택사항 초기화
                break;
            }
            case "BtnInterLock": {
                me.onBtnInterLock(btn);
                break;
            }
            case "btn_Move_WCO501": {
                me.onBtn_Move_WCO501(btn);
                break;
            }
            case "btn_SaveAs": {
                me.onBtn_SaveAs(btn);
                break;
            }
            case "btn_AddCustomer": {
                // 거래처 추가
                me.onBtn_AddCustomer(btn);
                break;
            }
        }
    },

    onBtn_AddCustomer: function (btn) {
        var me = this;

        var win;
        if (!win) {
            win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
            win.getController().pCtrl = me;
            win.getController().pLocation = btn.up("grid");
            win.getController().pSingleFlag = "2"; // 멀티
            win.getController().pParam1 = "";
            win.getController().pParam2 = "";
            win.down("#grid_Customer").columnManager.getHeaderByDataIndex("SELECT").setHidden(false);
            win.down("#panel_BtnAll").setHidden(false);
            win.down("#grid_SelectCustomer").setHidden(false);
            win.getController().onView();
        }
        win.show();
    },

    onSet_CUSTOMER_Multi: function (grid, pStore) {
        var me = this;

        var store = grid.getStore();

        pStore.each(function (record, index) {
            if (!store.findRecord("CUSTOMER_CODE", record.get("CUSTOMER_CODE"))) {
                record.set("MATERIAL_CODE", me.rSelectMaterial);
                record.set("OPMAN_CODE", gUserId);
                record.set("IUD", "IU");
                store.add(record.copy(null));
            }
        });

        store.sync({
            success: function () {
                showToast("알림", "거래처를 추가 하였습니다.");
            },
            callback: function () {
                store.reload();
            },
        });
    },

    onDel_Customer: function (grid, rowIndex, colIndex) {
        var me = this;

        grid.getSelectionModel().select(rowIndex);
        var sm = grid.getSelectionModel().getSelection()[0];
        var store = grid.getStore();

        if (sm) {
            Ext.MessageBox.show({
                title: "알림",
                msg:
                    '이 거래처를 삭제하시겠습니까? <br><i class="fa fa-file-o" aria-hidden="true" style="padding:10px 0 0 0;font-size:14px;"></i>&nbsp' +
                    sm.get("CUSTOMER_NAME"),
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.WARNING,
                buttonText: {
                    yes: "예(Y)",
                    no: "아니요(N)",
                },
                fn: function (btn) {
                    if (btn == "yes") {
                        sm.set("MATERIAL_CODE", me.rSelectMaterial);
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

    onBtnInterLock: function (btn) {
        var me = this;

        var MATERIAL_CODE = me.getView().down("#MATERIAL_CODE").getValue().trim();
        if (MATERIAL_CODE == "") {
            return;
        }

        var grid = btn.up("grid");
        var store = grid.getStore();

        var form = btn.up("form").getForm(),
            values = form.getFieldValues();

        var INTER_LOCK_FLAG;
        var INTER_LOCK_FLAG_NAME;

        if (me.getView().down("segmentedbutton").getValue() == 0) {
            INTER_LOCK_FLAG = "1";
            INTER_LOCK_FLAG_NAME = "중요설정";
        } else if (me.getView().down("segmentedbutton").getValue() == 1) {
            INTER_LOCK_FLAG = "2";
            INTER_LOCK_FLAG_NAME = "해제";
        }
        if (me.getView().down("segmentedbutton").getValue() == 2) {
            INTER_LOCK_FLAG = "0";
            INTER_LOCK_FLAG_NAME = "확인설정";
        }

        if (form.isValid()) {
            var record = {
                MATERIAL_CODE: MATERIAL_CODE,
                INTER_LOCK_GBN_CODE: values.INTER_LOCK_GBN_CODE,
                INTER_LOCK_SEQ: 0,
                INTER_LOCK_FLAG: INTER_LOCK_FLAG,
                INTER_LOCK_FLAG_NAME: INTER_LOCK_FLAG_NAME,
                INTER_LOCK_APPLY_TIME:
                    Ext.util.Format.date(values.INTER_LOCK_APPLY_DATE, "Ymd") + values.INTER_LOCK_APPLY_TIME,
                INTER_LOCK_CNT: values.INTER_LOCK_CNT,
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
                },
                callback: function () {
                    me.onView();
                    form.reset();
                },
            });
        }
    },

    onRenderer_INTER_LOCK_GBN_CODE: function (value) {
        var me = this;

        var store = this.getViewModel().getStore("cboStore_INTER_LOCK_GBN_CODE");
        if (value) {
            var record = store.findRecord("CODE_ID", value);
            if (record) {
                return record.get("CODE_NAME");
            }
        }
    },

    uploadAfterrender: function (fileObj) {
        fileObj.fileInputEl.set({ multiple: "multiple" });
    },

    uploadChange: function (btn, e, value) {
        var me = this;

        var MATERIAL_CODE = me.getView().down("#MATERIAL_CODE").getValue().trim();
        if (MATERIAL_CODE == "") {
            return;
        }

        this.duringFileSelect = true;

        ((upload = btn.fileInputEl.dom), (files = upload.files));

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

        me.onLfn_TDO704_TCO403H_IUD(MATERIAL_CODE);
        me.ftpSubmit(MATERIAL_CODE);
    },

    onLfn_TDO704_TCO403H_IUD: function (MATERIAL_CODE) {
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
                        DOCU_CODE: DOCU_CODE,
                        DOCU_NAME: me.NAMES[i],
                        FILE_SIZE: me.SIZES[i],
                        FILE_EXT: me.TYPES[i].toLowerCase(),
                        MATERIAL_CODE: MATERIAL_CODE,
                        SECURITY_ALL_OPEN_FLAG: "1",
                        OPMAN_CODE: gUserId,
                        IUD: "I",
                    };

                    Ext.Ajax.request({
                        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_04_IUD",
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
                                "문서를 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.",
                            );
                            return;
                        },
                    });
                },
            });
        }
    },

    ftpSubmit: function (MATERIAL_CODE) {
        var me = this;

        var form = this.getView().down("#form_Docu").getForm();
        form.submit({
            url: Ext.manifest.api_url + "/com/etc/jvFileUpload?DOCU_CODE=" + me.arrayDocu + "&GUBUN_CODE=01",
            waitMsg: "파일 업로드중..",
            success: function (fp, res) {
                showToast("알림", "파일을 업로드 하였습니다.");
                me.getView().down("filefield").fileInputEl.set({ multiple: "multiple" });
                me.onLsb_GetDocuInfo(MATERIAL_CODE);
            },
            failure: function (response, request) {
                Ext.Msg.alert(
                    "알림",
                    "첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.",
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
                        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_04_IUD",
                        method: "POST",
                        async: false,
                        params: {
                            data: Ext.util.JSON.encode(myObj),
                        },
                        success: function (response) {},
                        failure: function () {
                            Ext.Msg.alert(
                                "알림",
                                "잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.",
                            );
                            return;
                        },
                    });
                }

                me.arrayDocu = "";
                me.onLsb_GetDocuInfo(MATERIAL_CODE);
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
            win.getController().onSetView_04(this, sm.get("MATERIAL_CODE").trim(), "", sm.get("DOCU_CODE").trim());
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
                buttonText: {
                    yes: "예(Y)",
                    no: "아니요(N)",
                },
                fn: function (btn) {
                    if (btn == "yes") {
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

    onFocusleave: function (field) {
        var me = this;

        switch (field.name) {
            case "UNIT_WEIGHT":
            case "PACKING_WEIGHT":
            case "PACKING_EA": {
                me.onAutoNumber(field);
            }
        }
    },

    onAutoNumber: function (field) {
        var me = this;

        var form = field.up("form").getForm();

        var vUNIT_WEIGHT = form.findField("UNIT_WEIGHT").getValue();
        var vPACKING_WEIGHT = form.findField("PACKING_WEIGHT").getValue();
        var vPACKING_EA = form.findField("PACKING_EA").getValue();

        if (field.name == "PACKING_WEIGHT") {
            form.findField("PACKING_EA").setValue(vPACKING_WEIGHT / vUNIT_WEIGHT);
        } else {
            form.findField("PACKING_WEIGHT").setValue(vUNIT_WEIGHT * vPACKING_EA);
        }
    },

    onBeforeClose: function () {
        var me = this;

        var form = me.getView().down("#form_Detail");
        if (form.isDirty()) {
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
                        form.getForm().reset();
                        me.getView().up("tabpanel").getTabBar().closeTab(me.getView().tab);
                    }
                },
            });
            return false;
        }
    },

    onBtn_Move_WCO501: function () {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var sm = grid.getSelectionModel().getSelection()[0];

        if (!sm) {
            Ext.Msg.alert("알림", "제품을 선택하세요.");
            return;
        }

        onSetMove_WCO501(sm.get("MATERIAL_CODE")); // 작업표준서 이동
    },

    onBtn_SaveAs: function (btn) {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var sm = grid.getSelectionModel().getSelection()[0];

        if (!sm) {
            Ext.Msg.alert("알림", "제품을 선택하세요.");
            return;
        }

        var form = me.getView().down("#form_Detail").getForm();
        Ext.MessageBox.show({
            title: "알림",
            msg:
                '해당 제품을 <span style="font-weight:bold;">[' +
                form.findField("MATERIAL_NAME").getValue() +
                "]</span> 다른 제품으로 저장하시겠습니까?",
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            buttonText: {
                yes: "예(Y)",
                no: "아니요(N)",
            },
            fn: function (btn) {
                if (btn == "yes") {
                    form.findField("MATERIAL_CODE").setValue("");
                    me.onReg();
                }
            },
        });
    },

    onKeyDown: function (field, event) {
        var me = this;

        switch (field.name) {
            case "BOXING_MACHINE":
            case "CAP":
            case "MASH_NET":
            case "BOXING_TYPE":
            case "PACKING_PAPER_KIND": {
                if (event.getKey() == event.ENTER && field.getValue().length > 0) {
                    me.onOpen_WCO302_WIN02(field);
                }
                break;
            }
        }
    },

    onOpenWindow: function (field) {
        var me = this;

        switch (field.name) {
            case "BOXING_MACHINE":
            case "CAP":
            case "MASH_NET":
            case "BOXING_TYPE":
            case "PACKING_PAPER_KIND": {
                me.onOpen_WCO302_WIN02(field);
                break;
            }

            case "QC_KIND_NAME1":
            case "QC_KIND_NAME2": {
                var win;
                if (!win) {
                    win = Ext.create("iPlusERP.view.QC.WQC100.WQC106_WIN01");
                    win.getController().pCtrl = me;
                    win.getController().pLocation = field.up("form").getForm();
                    win.getController().pSingleFlag = "1";
                    win.getController().pParam1 = "";
                    win.getController().pParam2 = "";
                    win.getController().onView();
                }
                win.show();
                break;
            }

            case "ITEM_GROUP_NAME": {
                var win;
                if (!win) {
                    win = Ext.create("iPlusERP.view.CO.WCO300.WCO302_WIN02");
                    win.getController().pCtrl = me;
                    win.getController().pLocation = field.up("form");
                    win.getController().pSingleFlag = "1";
                    win.getController().pParam1 = "A";
                    win.getController().pParam2 = "";
                    win.getController().pParam3 = me.rSelectMaterial;
                    win.down("#grid_Material").columnManager.getHeaderByDataIndex("SELECT").setHidden(true);
                    win.down("#panel_BtnAll").setHidden(true);
                    win.down("#grid_SelectMaterial").setHidden(true);
                    win.getController().onView();
                }
                win.show();
                break;
            }
        }
    },

    onSet_Material_Single: function (form, record) {
        var me = this;

        var form = form.getForm();

        form.findField("ITEM_GROUP_CODE").setValue(record.get("MATERIAL_CODE"));
        form.findField("ITEM_GROUP_NAME").setValue(record.get("MATERIAL_NAME"));
    },

    onOpen_WCO302_WIN02: function (field) {
        var me = this;

        var win;
        if (!win) {
            win = Ext.create("iPlusERP.view.common.window.FrmSY113_Window");
            win.getController().pCtrl = me;
            win.getController().pLocation = field;
            win.getController().pSingleFlag = "1";
            win.getController().pParam1 = field.fieldGubun;
            win.getController().pParam2 = "";
            win.down("grid").setTitle(
                field.fieldLabel.replace('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>', "") +
                    ' 선택 <span style="font-size:12px;">(공통코드:' +
                    field.fieldGubun +
                    ")",
            );
        }
        win.show();
        win.down("#tf_Search").setValue(field.getValue());
        win.getController().onView();
    },

    onSet_GubunText: function (field, pRecord) {
        var me = this;

        field.setValue(pRecord.get("CODE_NAME"));
    },

    onSet_QC_Single: function (form, record, combo, KFDA_REPORT_NO) {
        var me = this;

        //		form.findField('KFDA_REPORT_NO').setValue((KFDA_REPORT_NO == '') ? form.findField('KFDA_REPORT_NO').getValue() : KFDA_REPORT_NO);

        form.findField("QC_KIND1").setValue(record.get("QC_KIND1"));
        form.findField("QC_KIND_NAME1").setValue(record.get("QC_KIND_NAME1"));

        form.findField("QC_KIND2").setValue(record.get("QC_KIND2"));
        form.findField("QC_KIND_NAME2").setValue(record.get("QC_KIND_NAME2"));

        //		form.findField('QCCM_KIND_CD').setValue(combo.getValue());
    },

    onOverlap_Material: function (
        MATERIAL_CODE,
        MATERIAL_NAME,
        MATERIAL_SPEC,
        PART_NO,
        MATERIAL_FLAG,
        STORE_METHOD,
        EXPIRY_DAY_CNT,
        EXPIRY_MONTH_CNT,
    ) {
        var me = this;

        var isThare = false;

        Ext.Ajax.request({
            url: Ext.manifest.api_url + "/com/common/jvStoreFunction_CHECK_OVERLAP_MATERIAL",
            async: false,
            params: {
                MATERIAL_CODE: MATERIAL_CODE,
                MATERIAL_NAME: MATERIAL_NAME,
                MATERIAL_SPEC: MATERIAL_SPEC,
                PART_NO: PART_NO,
                MATERIAL_FLAG: MATERIAL_FLAG,
                STORE_METHOD: STORE_METHOD,
                EXPIRY_DAY_CNT: EXPIRY_DAY_CNT,
                EXPIRY_MONTH_CNT: EXPIRY_MONTH_CNT,
            },
            success: function (response) {
                var obj = JSON.parse(response.responseText);

                if (Number(obj[0].CNT) > 0) {
                    isThare = true;
                }
            },
            failure: function () {
                Ext.Msg.alert(
                    "알림",
                    "제품 중복여부를 체크하는중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.",
                );
            },
        });

        return isThare;
    },

    onRenderer_FLOWINOUT: function (value, meta, record) {
        var me = this;

        var store = this.getViewModel().getStore("storeCombo_17");
        if (value) {
            var record = store.findRecord("CODE_ID", value);
            if (record) {
                return record.get("CODE_NAME");
            }
        }
    },

    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up("button");

        if (btn.itemId == "btn_SearchDate01" || btn.itemId == "btn_SearchDate04") {
            // 접수일 검색
            me.onSet_BtnText(btn, "접수일", menu);
        } else if (btn.itemId == "btn_SearchDate02") {
            // 반출일 검색
            me.onSet_BtnText(btn, "반출일", menu);
        } else if (btn.itemId == "btn_SearchDate03") {
            // 반입일 검색
            me.onSet_BtnText(btn, "반입일", menu);
        }
    },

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

    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down("#tf_Search2").getValue(),
            search2 = me.getView().down("#tf_SERIAL_NO").getValue(),
            search3 = me.getView().down("#tf_PRODUCT_SERIAL_NO").getValue(),
            search4 = me.getView().down("#tf_CUSTOMER_NAME").getValue(),
            search6 = me.getView().down("#tf_MATERIAL_CODE").getValue(),
            search7 = me.getView().down("#tf_MATERIAL_NAME").getValue(),
            search8 = me.getView().down("#tf_MATERIAL_SPEC").getValue();

        if (search2 || search3 || search4 || search6 || search7 || search8) {
            btn.up("button").setText("검색어 설정됨");
        } else {
            btn.up("button").setText("검색어");
        }

        var menu = btn.up("toolbar").ownerCt;
        menu.hide();

        me.getView().down("#tf_Search").setValue(me.getView().down("#tf_Search2").getValue());
        me.onView();
    },

    onReset_SearchField: function (btn) {
        var me = this;

        btn.up("button").setText("검색어");

        me.getView().down("#tf_Search2").setValue("");
        me.getView().down("#tf_SERIAL_NO").setValue("");
        me.getView().down("#tf_PRODUCT_SERIAL_NO").setValue("");
        me.getView().down("#tf_CUSTOMER_NAME").setValue("");
        //		me.getView().down('#tf_ORDER_NO').setValue('');
        me.getView().down("#tf_MATERIAL_CODE").setValue("");
        me.getView().down("#tf_MATERIAL_NAME").setValue("");
        me.getView().down("#tf_MATERIAL_SPEC").setValue("");
    },

    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down("#combo_01").getValue(),
            opt2 = me.getView().down("#combo_02").getValue(),
            opt3 = me.getView().down("#combo_03").getValue(),
            opt4 = me.getView().down("#combo_04").getValue(),
            opt5 = me.getView().down("#combo_05").getValue(),
            opt6 = me.getView().down("#cbf_PLANT").getValue(),
            opt6 = me.getView().down("#cbo_SearchGubun").getValue();

        if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6) {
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

        me.getView().down("#combo_01").setValue("1120402");
        me.getView().down("#combo_02").setValue(null);
        me.getView().down("#combo_03").setValue(null);
        me.getView().down("#combo_04").setValue(null);
        me.getView().down("#combo_05").setValue("0");
        me.getView().down("#combo_04").setValue(null);
        me.getView().down("#cbf_PLANT").setValue(null);
    },

    onKeyPress: function (textfield, event, options) {
        var me = this;
        if (event.getKey() == event.ENTER) {
            me.onView();
        }
    },
});
