/***************************************************************************
 * 프로그램명 : K/D 섷정 win controller
 * 파  일  명 : WSA321Controller_WIN01
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.20
 * 테  이  블 : TCO501, TCO403, TSA308A, TAC102
 * 참조 테이블: TCO101, TIN114, TCO408, TCO601,  TMA921, TCO102, TMA920, TCO102, TCO202
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : K/D 섷정 win controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA310.WSA321Controller_WIN01', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WSA312_WIN01',

    pCtrl: false,
    rSelectRecord: false, // 메인화면의 레코드
    rClickRecord: false, // 디테일 화면의 레코드
    pOverapFlag: false, // 중복가능 true
    rRegFlag: false, // 저장기능 유무
    rSearchFlag: false, // 통합검색기능 유무

    init: function () {
        this.control({
            WSA312_WIN01_VW: {
                boxready: 'onBoxReady',
            },
            'WSA312_WIN01_VW button': {
                click: 'onBtnClick',
            },
            'WSA312_WIN01_VW textfield': {
                keypress: this.onkeypress,
            },
            'WSA312_WIN01_VW #gridBomList': {
                cellclick: 'onCellClickMatCode',
            },
        });
    },

    onBoxReady: function () {
        var me = this;

        me.onSetButton(); // 화살표, 저장 btn 셋팅 , 통합검색 셋팅
        me.onSetOrder(); // 수주정보 셋팅
        me.onView(); // 조회
    },

    onSetButton: function () {
        var me = this;

        var grid = me.getView().down('#gridBomList');
        var detailGrid = me.getView().down('#gridCntList');

        if (me.rRegFlag == '0' || !me.rRegFlag) {
            me.getView().down('#multiBtn').setHidden(true);
            me.getView().down('#btn_Recent').setHidden(true); // 최근 k/d납품내역 버튼
            me.getView().down('#btn_Apply').setHidden(true); // 저장 버튼

            grid.columns[1].setHidden(true); // 표준 bom 내역 '컬럼 select' => hidden
            detailGrid.columns[1].setHidden(true); // k/d 납품 선택 내역 '컬럼 delete' => hidden
        }

        if (me.rSearchFlag == '0' || !me.rSearchFlag) {
            me.getView().down('#tf_Search').setHidden(true);
        }
    },

    onCellClickMatCode: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
        if (dataIndex == 'MAT_CODE') {
            const selectStore = this.getViewModel().getStore('storeCntList');

            if (me.pOverapFlag) {
                selectStore.add(record.copy(null));
            } else {
                if (!selectStore.findRecord('MAT_CODE', record.get('MAT_CODE'), 0, false, false, true)) {
                    const cpRecord = record.copy(null);
                    cpRecord.set('NEW_FLAG', '1');
                    selectStore.add(cpRecord);
                }
            }
        }
    },

    // grid 표준 BOM 내역
    onView: function () {
        var me = this;

        const grid = me.getView().down('#gridBomList');
        const store = me.getViewModel().getStore('storeBomList');
        store.load({
            params: {
                // 날짜 값 확인하기
                FACTORY_CODE: gFactoryCode,
                ITEM_CODE: me.rClickRecord.get('ITEM_CODE'),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    // K/D 납품 선택 내역
                    me.onViewCnt();
                }
            },
        });
    },

    onkeypress: function (textfield, event, options) {
        var me = this;
        var grid = me.getView().down('#gridBomList');
        const store = me.getViewModel().getStore('storeBomList');
        var search = me.getView().down('#tf_Search').getValue();

        if (event.getKey() == event.ENTER) {
            for (var i = 0; i < store.getCount(); i++) {
                var record = store.getAt(i);

                if (record.get('MAT_CODE').indexOf(search) != -1) {
                    // 구성품코드와 통합검색값이 일치한 경우
                    grid.getView().focusRow(i);
                    grid.getSelectionModel().select(i);
                }

                if (record.get('MATERIAL_NAME').indexOf(search) != -1) {
                    // 구성품명과 통합검색값이 일치한 경우
                    grid.getView().focusRow(i);
                    grid.getSelectionModel().select(i);
                }

                if (record.get('MATERIAL_SPEC').indexOf(search) != -1) {
                    // 규격과 통합검색값이 일치한 경우
                    grid.getView().focusRow(i);
                    grid.getSelectionModel().select(i);
                }
            }
            return;
        }
    },

    // 저장 => 세부정보
    onBtn_Apply: function (btn) {
        var me = this;
        const store = me.getViewModel().getStore('storeCntList');

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인
        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
            return;
        }

        const form = me.getView().down('#formMain').getForm();

        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN01_02_IUD',
            params: {
                TSA308AVO_D: Ext.encode(me.onItemsTSA308A_D(form)), // Delete
                TSA308AVO_I: Ext.encode(me.onItemsTSA308A_I()), // Insert
                TSA308VO: Ext.encode(me.onItemsTSA308(form)), // Update
            },
            success: function (response) {
                me.getView().getEl().unmask();
                var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                if (obj && obj.success == 'false') {
                    Ext.MessageBox.show({
                        title: TITLE_ERROR,
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK,
                    });
                    return;
                }
                showToast(TITLE_INFO, MESSAGE_REG);
                me.onView();
                me.pCtrl.onView();
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    // K/D 납품 선택내역 저장 [param] (Delete)
    onItemsTSA308A_D: function (form) {
        var me = this;
        const values = form.getValues();

        values.OPMAN_CODE = gUserId;
        values.FACTORY_CODE = gFactoryCode;

        return values;
    },

    // K/D 납품 선택내역 저장 [param] (Insert)
    onItemsTSA308A_I: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('storeCntList');

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);
            record.set('FACTORY_CODE', gFactoryCode);
            record.set('ORDER_NO', me.getView().down('#tf_OREDER_NO').getValue());
            record.set('ORDER_HISTNO', me.getView().down('#ORDER_HISTNO').getValue());
            record.set('ORDER_SEQNO', me.getView().down('#ORDER_SEQNO').getValue());
            record.set('ITEM_CODE', me.getView().down('#tf_MATERIAL_CODE').getValue());
            record.set('CUSTOMER_CODE', me.getView().down('#tf_CUSTOMER_CODE').getValue());
            record.set('OPMAN_CODE', gUserId);
            record.set('IUD', 'I');
            record.set('VIEW_SEQ', i + 1);

            items.push(record.data);
        }

        return items;
    },

    // K/D 납품 선택내역 저장 [param] (Update)
    onItemsTSA308: function (form) {
        var me = this;
        const values = form.getValues();

        values.IUD = 'D';
        values.OPMAN_CODE = gUserId;
        values.FACTORY_CODE = gFactoryCode;

        return values;
    },

    // tab => 수주품목 grid 조회
    onCheckTSA308A: function () {
        var me = this;
        let isThere = true;

        const grid = me.getView().down('#gridCntList');
        const store = me.getViewModel().getStore('storeCntList');

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (!record.get('MAT_CODE')) {
                // 구성품 코드
                onCellEditFocusAlert(i, 'MATERIAL_CODE', grid);
                return;
            }
            if (!record.get('MATERIAL_FLAG_NAME')) {
                // 품목명
                onCellEditFocusAlert(i, 'MATERIAL_NAME', grid);
                return;
            }
        }

        return isThere;
    },

    // grid K/D 납품 선택내역
    onViewCnt: function () {
        var me = this;

        var grid = me.getView().down('#gridCntList');
        const store = me.getViewModel().getStore('storeCntList');

        // console.log('aaa', me.rSelectRecord);

        // TO_DO: !me.rSelectRecord 이 조건이 들어간 이유 확인 필요... -> 2024/12/18
        // if(!me.rSelectRecord){
        // 	store.load({
        // 		params: {   // 날짜 값 확인하기
        // 			FACTORY_CODE: gFactoryCode,
        // 			ORDER_NO: me.rSelectRecord ? me.rSelectRecord.get('ORDER_NO') : me.rClickRecord.get('ORDER_NO'),
        // 			ORDER_HISTNO: me.rSelectRecord ? me.rSelectRecord.get('ORDER_HISTNO') : me.rClickRecord.get('ORDER_HISTNO'),
        // 			ORDER_SEQNO: me.rSelectRecord.get('ORDER_SEQNO') ? me.rSelectRecord.get('ORDER_SEQNO') : me.rClickRecord.get('ORDER_SEQNO'),
        // 		},
        // 		callback: function (records, op, success) {
        // 			if (success) {
        // 				if (records.length == 0) {
        // 					return;
        // 				}

        // 			}
        // 		}
        // 	});
        // }

        store.load({
            params: {
                // 날짜 값 확인하기
                FACTORY_CODE: gFactoryCode,
                ORDER_NO: me.rSelectRecord ? me.rSelectRecord.get('ORDER_NO') : me.rClickRecord.get('ORDER_NO'),
                ORDER_HISTNO: me.rSelectRecord ? me.rSelectRecord.get('ORDER_HISTNO') : me.rClickRecord.get('ORDER_HISTNO'),
                ORDER_SEQNO: me.rSelectRecord.get('ORDER_SEQNO') ? me.rSelectRecord.get('ORDER_SEQNO') : me.rClickRecord.get('ORDER_SEQNO'),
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

    // 수주정보 세팅
    onSetOrder: function () {
        var me = this;

        me.getView()
            .down('#tf_OREDER_NO')
            .setValue(me.rSelectRecord ? me.rSelectRecord.get('ORDER_NO') : me.rClickRecord.get('ORDER_NO')); // 수주번호
        me.getView()
            .down('#ORDER_HISTNO')
            .setValue(me.rSelectRecord ? me.rSelectRecord.get('ORDER_HISTNO') : me.rClickRecord.get('ORDER_HISTNO'));
        me.getView()
            .down('#ORDER_SEQNO')
            .setValue(me.rClickRecord.get('ORDER_SEQNO') ? me.rClickRecord.get('ORDER_SEQNO') : '');
        me.getView()
            .down('#tf_CUSTOMER_NAME')
            .setValue(
                me.rSelectRecord
                    ? me.rSelectRecord.get('M_CUSTOMER_NAME')
                        ? me.rSelectRecord.get('M_CUSTOMER_NAME')
                        : me.rSelectRecord.get('CONSIGNEE_NAME')
                    : me.rClickRecord.get('CONSIGNEE_NAME')
            ); // 거래처
        me.getView()
            .down('#tf_CUSTOMER_CODE')
            .setValue(
                me.rSelectRecord
                    ? me.rSelectRecord.get('M_CUSTOMER_CODE')
                        ? me.rSelectRecord.get('M_CUSTOMER_CODE')
                        : me.rSelectRecord.get('CONSIGNEE_CODE')
                    : me.rClickRecord.get('CONSIGNEE_CODE')
            ); // 거래처 코드
        me.getView().down('#tf_MATERIAL_CODE').setValue(me.rClickRecord.get('ITEM_CODE')); // 품목코드
        me.getView().down('#tf_MATERIAL_NAME').setValue(me.rClickRecord.get('MATERIAL_NAME')); // 품목명
        me.getView().down('#tf_MATERIAL_SPEC').setValue(me.rClickRecord.get('MATERIAL_SPEC')); // 규격
    },

    onBtnClick: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_Right': {
                me.onBtn_Right(btn);
                break;
            }
            case 'btn_DoubleRight': {
                me.onBtn_DoubleRight(btn);
                break;
            }
            case 'btn_Left': {
                me.onBtn_Left(btn);
                break;
            }
            case 'btn_DoubleLeft': {
                me.onBtn_DoubleLeft(btn);
                break;
            }
            case 'btn_Apply': {
                me.onBtn_Apply(btn);
                break;
            }
            case 'btn_Recent': {
                me.onBtn_Recent(btn);
                break;
            }
        }
    },

    // 최근 k/d정보 데이터 가져오기
    onBtn_Recent: function (btn) {
        var me = this;
        var grid = me.getView().down('#gridCntList');
        const store = me.getViewModel().getStore('storeRecentCntList');
        var cntStore = me.getViewModel().getStore('storeCntList');
        var arrayRecords = [];

        store.load({
            params: {
                ITEM_CODE: me.rClickRecord.get('ITEM_CODE'),
                CUSTOMER_CODE: me.rSelectRecord
                    ? me.rSelectRecord.get('M_CUSTOMER_CODE')
                        ? me.rSelectRecord.get('M_CUSTOMER_CODE')
                        : me.rSelectRecord.get('CONSIGNEE_CODE')
                    : me.rClickRecord.get('CONSIGNEE_CODE'),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        showToast(replaceLocale('알림'), replaceLocale('최근 K/D 납품내역이 없습니다.'));
                        return;
                    }
                    cntStore.removeAll(); // 기존 조회 내역 삭제 후 최근 k/d 정보 불러오기

                    for (var i = 0; i < records.length; i++) {
                        var record = {
                            DELETE: false,
                            MAT_CODE: records[i].data.MAT_CODE,
                            MAT_QTY: records[i].data.MAT_QTY,
                            MATERIAL_FLAG_NAME: records[i].data.MATERIAL_FLAG_NAME,
                            MATERIAL_NAME: records[i].data.MATERIAL_NAME,
                            MATERIAL_SPEC: records[i].data.MATERIAL_SPEC,
                            MANUFACTORY: records[i].data.MANUFACTORY,
                            PART_NO: records[i].data.PART_NO,
                            UNIT_NAME: records[i].data.UNIT_NAME,
                            // UNIT_WEIGHT: records[i].data.UNIT_WEIGHT,
                            NOW_QTY1: records[i].data.NOW_QTY1,
                            NOW_QTY2: records[i].data.NOW_QTY2,
                        };
                        arrayRecords.push(record);
                    }
                    cntStore.add(arrayRecords);
                }
            },
        });
    },

    onBtn_Right: function (btn) {
        var me = this;

        let isThare = false;

        const mainStore = me.getViewModel().getStore('storeBomList'); // 표준 BOM 내역
        const selectStore = me.getViewModel().getStore('storeCntList'); // K/D 납품 선택내역

        mainStore.each(function (record) {
            if (record.get('SELECT')) {
                isThare = true;
            }
        });

        if (!isThare) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상을 선택하세요.'));
            return;
        }

        var records = [];
        mainStore.each(function (record) {
            if (record.get('SELECT')) {
                record.set('SELECT', false);
                if (me.pOverapFlag || me.pOverapFlag == '1') {
                    records.push(record.copy(null));
                } else {
                    if (!selectStore.findRecord('MAT_CODE', record.get('MAT_CODE'), 0, false, false, true)) {
                        records.push(record.copy(null));
                    }
                }
            }
        });

        selectStore.add(records);
    },

    onBtn_DoubleRight: function (btn) {
        var me = this;

        const mainStore = me.getViewModel().getStore('storeBomList');
        const selectStore = me.getViewModel().getStore('storeCntList');

        if (mainStore.getCount() == 0) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상이 없습니다.'));
            return;
        }

        var records = [];
        mainStore.each(function (record) {
            if (me.pOverapFlag || me.pOverapFlag == '1') {
                records.push(record.copy(null));
            } else {
                if (!selectStore.findRecord('MAT_CODE', record.get('MAT_CODE'), 0, false, false, true)) {
                    records.push(record.copy(null));
                }
            }
        });

        selectStore.add(records);
    },

    onBtn_Left: function (btn) {
        var me = this;

        var isThare = false;

        const selectStore = me.getViewModel().getStore('storeCntList');

        selectStore.each(function (record) {
            if (record.get('DELETE')) {
                isThare = true;
            }
        });

        if (!isThare) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상을 선택하세요.'));
            return;
        }

        var records = [];
        selectStore.each(function (record) {
            if (record.get('DELETE')) {
                records.push(record);
            }
        });

        selectStore.remove(records);
    },

    onBtn_DoubleLeft: function (btn) {
        var me = this;

        const selectStore = me.getViewModel().getStore('storeCntList');

        if (selectStore.getCount() == 0) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상이 없습니다.'));
            return;
        }

        var records = [];
        selectStore.each(function (record) {
            records.push(record);
        });

        selectStore.remove(records);
    },
});
