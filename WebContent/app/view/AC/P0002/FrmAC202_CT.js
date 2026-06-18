/***************************************************************************
 * 프로그램명 : 회계관리>회계통제관리>계정과목등록
 * 파  일  명 : FrmAC202_CT.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.12.28
 * 수정이력 
 *    1. 2018.12.04
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 계정등록 화면 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.AC.P0002.FrmAC202_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.FrmAC202_CT',
    rSelect: 0,
    NAMES: [],
    SIZES: [],
    TYPES: [],
    arrayDocu: '',
    isThere: true,

    searchIndexArr: [], //계정명 검색에 사용되는 변수. index 배열
    searchStr: '', //검색한 문자열

    init: function () {
        this.control({
            'FrmAC202 ': {},
            'FrmAC202 #mainGrid': {
                select: this.onSelect,
                beforeedit: this.onBeforeedit,
                itemcontextmenu: this.onItemContextMenu,
                edit: this.onEdit,
            },
            'FrmAC202 #detailGrid': {
                //					edit: this.onEdit,
                //					keydown : this.onKeyDown
            },
            'FrmAC202 textfield': {
                change: this.onChange,
                keypress: this.onKeyPress_SearchActName,
            },
            'FrmAC202 combobox': {
                change: this.onChange,
            },
            'FrmAC202 button': {
                click: 'onBtnClick',
            },
            'FrmAC202 #jukyoGrid': {
                beforeedit: this.onBeforeedit_jy,
            },
        });

        //this.onInit()
    },

    onInit: function () {
        var me = this;

        onSetCommonCombo(this, 'cboStore_ActKind', '681'); // 계정속성
        onSetCommonCombo(this, 'cboStore_CostType', '720'); // 원가유형
        onSetCommonCombo(this, 'cboStore_BudgetGbnFlag', '635'); // 예산통제구분
        onSetCommonCombo(this, 'cboStore_BudgetControl', '636', '1'); //예산통제기간
        //
    },

    onRenderer_Search2: function (value, meta, record) {
        var me = this;
        var grid = me.getView().down('#mainGrid');

        var searchString = me.getView().down('#serchActame').getValue();

        if (searchString.length > 0) {
            //			if (record.get('CHILD_CNT') > 0) {
            //				meta.style = 'font-weight:bold;';
            //			}

            return me.strMarkRedPlus(searchString, value);
        }

        //		if (record.get('CHILD_CNT') > 0) {
        //			meta.style = 'font-weight:bold;';
        //		}
        return value;
    },
    strMarkRedPlus: function (search, subject) {
        if (regExp_escape(search)) {
            return subject;
        }
        return subject.replace(new RegExp('(' + search + ')', 'gi'), "<span style='color:red;'><b>$1</b></span>");
    },
    onClearTriggerClick: function (field) {
        var me = this;

        field.setValue('');
    },
    onSearchActName: function (textfield) {
        var me = this;

        var gridMain = me.getView().down('#mainGrid');
        var store = me.getViewModel().getStore('store_MainList');

        // 스크롤코드
        //		var i;
        //		store.each(function(record, index){
        //
        //			var val = record.get('ACT_NAME');
        //			if (val == textfield.value) {
        //				i = index;
        //			}
        //		});
        //		gridMain.view.bufferedRenderer.scrollTo(i, false);

        // 나중 코드
        //		store.clearFilter();
        //		searchString = textfield.value.toLowerCase(),
        //        filterFn = function (node) {
        //           var children = node.childNodes,
        //              len = children && children.length,
        //              visible = v.test(node.get('ACT_NAME')),
        //              i;
        //           if (!visible) {
        //              for (i = 0; i < len; i++) {
        //                 if (children[i].isLeaf()) {
        //                    visible = children[i].get('visible');
        //                 } else {
        //                    visible = filterFn(children[i]);
        //                 }
        //                 if (visible) {
        //                    break;
        //                 }
        //              }
        //
        //           } else {
        //              for (i = 0; i < len; i++) {
        //                 children[i].set('visible', true);
        //              }
        //
        //           }
        //
        //           return visible;
        //        };
        //
        //     if (searchString.length < 1) {
        //        store.clearFilter();
        //     } else {
        //        v = new RegExp(searchString, 'i');
        //        store.getFilters().replaceAll({
        //           filterFn: filterFn
        //        });
        //     }

        //		store.clearFilter();
        //	    var searchValue = textfield.getValue();
        //	    if (!!searchValue) {
        //	        var filters = [
        //	             new Ext.util.Filter({
        //	                 filterFn: function (item) {
        //	                	 console.log(item);
        //	                     return item.get('ACT_NAME').toLowerCase().indexOf(searchValue.toLowerCase()) > -1;
        //	                 }
        //	             })
        //	        ];
        //	        store.filter(filters);
        //	    }

        // 처음 코드
        //		store.clearFilter();
        //
        //		store.filter({
        //		    property: 'ACT_NAME',
        //		    value: textfield.value,
        //		    anyMatch: true,
        //		    caseSensitive: false
        //		});
    },
    //	onKeyPress: function(textfield, event, options) {
    //		var me = this;
    //
    //		switch (textfield.itemId) {
    //			case 'serchActame': {
    //				if(event.getKey() == event.ENTER){
    //		            me.onSearchActName(textfield);
    ////					me.onView();
    //		        }
    //				break;
    //			}
    //		}
    //	},
    onChange: function (field, value) {
        var me = this;
        var grid = me.getView().down('#mainGrid');

        switch (field.itemId) {
            case 'serchActCode': {
                //검색속성 초기화
                me.searchStr = field.getValue();
                me.searchIndexArr = [];

                grid.getView().bufferedRenderer.refreshView(0); //refresh 및 scroll 초기화
                grid.getView().bufferedRenderer.scrollTo(0);

                me.onView();
                break;
            }
            case 'serchActame': {
                if (value == '') {
                    field.getTrigger('clear').hide();
                } else {
                    field.getTrigger('clear').show();
                }
                break;
            }
        }
    },
    onBeforeedit: function (editor, context, eOpts) {
        var me = this;

        var dataIndex = context.field;

        if (context.field == 'ACT_CODE') {
            if (context.record.get('IUD') == 'R') {
                return false;
            }
        }
    },
    onBeforeedit_jy: function (editor, context, eOpts) {
        var me = this;
        var grid = me.getView().down('#mainGrid');

        if (grid.getSelectionModel().getSelection().length === 0) {
            showToast('알림', '먼저 계정을 선택해주세요.');
            return false;
        }
    },
    onEdit: function (editor, context, eOpts) {
        var me = this;

        if (editor.grid.itemId == 'mainGrid') {
            if (context.field == 'ACT_REP_NAME') {
                context.record.set('ACT_REP_CODE', '');
            }
        }
    },
    onBtnClick: function (btn) {
        var me = this;

        if (btn.itemId == 'btn_Add') {
            var me = this;
            var grid = me.getView().down('#mainGrid');
            grid.getSelectionModel().select(me.rSelect);

            var data = grid.getSelectionModel().getSelection()[0];

            //'세' -> 하위코드를 등록할 수 없음
            if (data.get('ACT_CODE').substring(5, 7) != '00') {
                Ext.Msg.alert(
                    '알림',
                    '현재 선택한 계정코드로는 하위코드를 생성할 수 없습니다.<br>상위코드를 선택하세요'
                );
                return;
            }

            //'관', '항' -> 하위코드를 등록할 수 없음
            if (data.get('ACT_CODE').substring(1, 7) == '000000' || data.get('ACT_CODE').substring(2, 7) == '00000') {
                Ext.Msg.alert(
                    '알림',
                    '현재 선택한 계정코드로는 하위코드를 생성할 수 없습니다.<br>하위코드를 선택하세요'
                );
                return;
            }

            me.onRowInsert(grid, me.rSelect, 1);
        }
    },

    onRowInsert: function (grid, rowIndex, colIndex) {
        var me = this;

        //		grid.getSelectionModel().select(rowIndex);

        var data = grid.getSelectionModel().getSelection()[0],
            store = grid.getStore();
        var parentCode = data.get('ACT_CODE'); //수정1

        /*
         * 추가될 코드를 생성한다. (appendCode)
         * (parentCode.substring(3, 7) == '0000') 	==> 선택한 row가 '목'일 경우
         * (parentCode.substring(5, 7) == '00')		==> 선택한 row가 '절'일 경우
         */
        var lastCode = 0,
            appendCode = '0';
        if (parentCode.substring(3, 7) == '0000') {
            store.each(function (record) {
                if (
                    parentCode.substring(0, 3) == record.get('ACT_CODE').substring(0, 3) &&
                    record.get('ACT_CODE').substring(5, 7) == '00' &&
                    Number(record.get('ACT_CODE').substring(3, 5)) > lastCode
                ) {
                    lastCode = Number(record.get('ACT_CODE').substring(3, 5));
                }
            });
            lastCode += 1; //마지막 코드에 +1을 하여 코드를 생성한다.
            appendCode =
                String(lastCode).length == 1
                    ? parentCode.substring(0, 3) + '0' + lastCode + '00'
                    : parentCode.substring(0, 3) + lastCode + '00';
        } else if (parentCode.substring(3, 7) != '0000' && parentCode.substring(5, 7) == '00') {
            store.each(function (record) {
                if (
                    parentCode.substring(0, 5) == record.get('ACT_CODE').substring(0, 5) &&
                    Number(record.get('ACT_CODE').substring(5, 7)) > lastCode
                ) {
                    lastCode = Number(record.get('ACT_CODE').substring(5, 7));
                }
            });
            lastCode += 1; //마지막 코드에 +1을 하여 코드를 생성한다.
            appendCode =
                String(lastCode).length == 1
                    ? parentCode.substring(0, 5) + '0' + lastCode
                    : parentCode.substring(0, 5) + lastCode;
        }

        if (lastCode > 99) {
            Ext.Msg.alert('알림', '코드가 [99]이상으로는 항목을 추가할 수 없습니다.');
            appendCode = 'NewCode';
        }

        var record = {
            ACT_CODE: appendCode, //수정2
            CAP_CODE: '',
            ACT_NAME: '',
            ACT_CNAME: '',
            ACT_ENAME: '',
            ACT_IFRS_NAME: '',
            ACT_IFRS_CNAME: '',
            ACT_DC_FLAG: '',
            ACT_KIND: '',

            COST_TYPE: '',
            ACT_REP_CODE: '',
            ACT_USE_FLAG: '0',
            COST_FLAG: '0',
            CUST_MAND_FLAG: '0',
            PJT_FLAG: '0',
            VOTE_FLAG: '0',
            USE_FLAG: '0',

            BUDGET_CTRL_FLAG: '0',
            BUDGET_GBN_FLAG: '0',
            ITEM_COST_FLAG: '0',
            ITEM_COST_DIRECT_FLAG: '0',
            BUDGET_CONTROL: '',
            BUDGET_CONTROL: '',
            IUD: 'I',
            PARENT_CODE: parentCode, //수정3
            leaf: true,
        };

        //	    data.insertChild(0, record); //수정4
        //		grid.getSelectionModel().select(rowIndex+1);

        var appendRecord = data.appendChild(record); //맨 뒤에 추가한다.
        data.expand(); //수정4
        grid.getSelectionModel().select(appendRecord); //추가한 레코드 선택
        onCellEditFocus(store.indexOf(appendRecord), 0, grid); //추가한 레코드의 첫번째 컬럼을 선택
    },

    onRenderer_ActDcFlag: function (value, meta, rec) {
        //발주구분 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore('cboStore_DcFlag');
        var record = store.findRecord('ACT_DC_FLAG', value);
        if (record) {
            value = record.get('ACT_DC_NAME');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },
    //

    onRenderer_SubDcFlag: function (value, meta, rec) {
        //발주구분 스프레드 콤보 설정.
        var me = this;
        var store = this.getViewModel().getStore('storeCombo_SubDCFlag');
        var record = store.findRecord('ACT_SUB_DC_FLAG', value);
        if (record) {
            value = record.get('ACT_SUB_DC_NAME');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },
    onRenderer_ActKind: function (value, meta, rec) {
        //발주구분 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore('cboStore_ActKind');
        var record = store.findRecord('CODE_ID2', value);
        if (record) {
            value = record.get('CODE_NAME_FULL');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    onRenderer_ActKind: function (value, meta, rec) {
        //발주구분 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore('cboStore_ActKind');
        var record = store.findRecord('CODE_ID2', value);
        if (record) {
            value = record.get('CODE_NAME_FULL');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    onRenderer_CostType: function (value, meta, rec) {
        //발주구분 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore('cboStore_CostType');
        var record = store.findRecord('CODE_ID2', value);
        if (record) {
            value = record.get('CODE_NAME_FULL');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    onRenderer_BudgetControl: function (value, meta, rec) {
        //발주구분 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore('cboStore_BudgetControl');
        var record = store.findRecord('CODE_ID2', value);
        if (record) {
            value = record.get('CODE_NAME_FULL');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    onRenderer_BudgetGbnFlag: function (value, meta, rec) {
        //발주구분 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore('cboStore_BudgetGbnFlag');
        var record = store.findRecord('CODE_ID2', value);
        if (record) {
            value = record.get('CODE_NAME_FULL');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },
    onExcel: function () {
        var me = this;

        var grid = me.getView().down('#mainGrid');
        var sm = grid.getSelectionModel().getSelection()[0];

        if (!sm) {
            Ext.Msg.alert('알림', '조회된 관리항목코드가 없습니다.');
            return;
        }

        //		me.getView().down('#detailGrid').excelTitle =sm.data.M_ORDER_NO +'수주 세부현황'
        //		me.getView().down('#historyGrid').excelTitle = sm.data.M_CUSTOMER_NAME + ' 수주이력현황'

        var excelArray = [];
        excelArray.push(me.getView().down('#mainGrid')); // 메인현황
        excelArray.push(me.getView().down('#detailGrid')); // 세부현황

        var win;
        if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = '';
            win.getController().pParam1 = excelArray;
            win.getController().pParam2 = '';
            win.getController().onSetExcel();
        }
        win.show();
    },
    onView: function () {
        var me = this;

        var gridMain = me.getView().down('#mainGrid');
        var store = me.getViewModel().getStore('store_MainList');
        var ACT_CODE = me.getView().down('#serchActCode').getValue();
        gridMain.setStore(store); //==이부분을 추가했다..

        store.load({
            params: {
                ACT_CODE: ACT_CODE,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    //					gridMain.getView().refresh();	// 조회된 데이터 양이 너무 많을때 선택된 행이 화면에 보이게 하기 위해서 리프레쉬 후
                    gridMain.view.bufferedRenderer.refreshView(0);
                    gridMain.view.bufferedRenderer.scrollTo(me.rSelect, false);
                    gridMain.getSelectionModel().select(me.rSelect);
                }
            },
        });
    },
    //
    onDetailView: function (value) {
        var me = this;

        var ActCode = value;

        var store = this.getViewModel().getStore('store_detailList');
        store.load({
            params: {
                ACT_CODE: ActCode,
                DC_FLAG: '2',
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

    onDetailView2: function (value) {
        var me = this;

        var ActCode = value;

        var store = this.getViewModel().getStore('store_detailList2');
        store.load({
            params: {
                ACT_CODE: ActCode,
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

    onJukyoView: function (value) {
        var me = this;

        var ActCode = value;

        var store = this.getViewModel().getStore('store_jukyoList');
        store.load({
            params: {
                ACT_CODE: ActCode,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        store.add({
                            ACT_CODE: ActCode,
                            JY_SEQ: 0, //신규일 경우 0으로 설정
                            JY_CONTENT: '',
                            VIEW_SEQ: 1,
                        });
                        return;
                    }
                }
            },
        });
    },

    onAdd_jcRowAdd: function (grid, rowIndex) {
        var me = this;
        var mainGrid = me.getView().down('#mainGrid');
        var store = this.getViewModel().getStore('store_detailList2');
        var actCode = mainGrid.getSelectionModel().getSelection()[0].get('ACT_CODE');

        grid.getSelectionModel().select(rowIndex); //[-]클릭시 record선택이 안되기 떄문에 선택해줌.
        var record = grid.getSelectionModel().getSelection()[0];
        if (record.get('ACT_CODE') == '999') {
            return; //적요사항미사용 계정일 경우 ACT_CODE를 999 가져왔음.
        }

        store.add({
            ACT_CODE: actCode,
            COL_SEQ: 0,
            COL_NAME: '',
            COL_DESC: '',
            DEPT_DESC: '',
            AMT_LIMIT: '',
            CONFIRM_DESC: '',
            REMARK: '',
            DELETE_FLAG: '0',
            OPMAN_CODE: gUserId,
            IUD: 'IU',
        });
    },
    onDelete_jcRow: function (grid, rowIndex, colIndex) {
        var mainGrid = me.getView().down('#mainGrid');
        var store = this.getViewModel().getStore('store_jukyoList');
        var actCode = mainGrid.getSelectionModel().getSelection()[0].get('ACT_CODE');

        var me = this,
            store = grid.getStore(),
            sm = grid.getSelectionModel().getSelection()[0],
            next_record = store.getAt(rowIndex + 1);

        Ext.MessageBox.show({
            title: '알림',
            msg: '삭제하시겠습니까?',
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
                yes: '예(Y)',
                no: '아니요(N)',
            },
            fn: function (btn) {
                if (btn == 'yes') {
                    sm.set('OPMAN_CODE', gUserId);
                    sm.set('IUD', 'D');
                    store.remove(sm);
                    store.sync({
                        success: function () {
                            showToast('알림', '삭제 하였습니다.');
                            me.onDetailView2(actCode);
                        },
                    });
                }
            },
        });
    },
    onAdd_JukyoRow: function (grid, rowIndex) {
        var me = this;
        var mainGrid = me.getView().down('#mainGrid');
        var store = this.getViewModel().getStore('store_jukyoList');
        var actCode = mainGrid.getSelectionModel().getSelection()[0].get('ACT_CODE');

        grid.getSelectionModel().select(rowIndex); //[-]클릭시 record선택이 안되기 떄문에 선택해줌.
        var record = grid.getSelectionModel().getSelection()[0];
        if (record.get('ACT_CODE') == '999') {
            return; //적요사항미사용 계정일 경우 ACT_CODE를 999 가져왔음.
        }

        store.add({
            ACT_CODE: actCode,
            JY_SEQ: 0, //신규일 경우 0으로 설정
            JY_CONTENT: '',
            VIEW_SEQ: store.getCount() + 1,
        });
    },
    onDel_JukyoRow: function (grid, rowIndex) {
        var me = this;
        var store = this.getViewModel().getStore('store_jukyoList');

        grid.getSelectionModel().select(rowIndex); //[-]클릭시 record선택이 안되기 떄문에 선택해줌.
        var record = grid.getSelectionModel().getSelection()[0];

        if (record.get('ACT_CODE') == '999') {
            return; //적요사항미사용 계정일 경우 ACT_CODE를 999 가져왔음.
        }

        record.set('IUD', 'D');
        store.remove(record);
        store.each(function (record, index) {
            record.set('VIEW_SEQ', index + 1);
            record.set('OPMAN_CODE', gUserId);
        });
    },

    onSelect: function (grid, record, index, eOpts) {
        var me = this;
        me.rSelect = index;

        var actcode = record.get('ACT_CODE');
        me.onDetailView(actcode);
        me.onDetailView2(actcode);
        me.onJukyoView(actcode);
    },
    onOpenWindow: function (c) {
        var me = this;

        if (c.itemId == 'col_ActRepName') {
            var win;
            if (!win) {
                win = Ext.create('iPlusERP.view.W0004.FrmEA104_10_Window2');
                win.getController().pCtrl = me;
                win.getController().pLocation = c;
                win.getController().pParam1 = '';
                win.getController().pParam2 = '';
                win.getController().onView();
            }
            win.show();
        }
    },
    onSet_GUBUN: function (field, record) {
        var me = this;

        //		var sm = field.up('grid').getSelectionModel().getSelection()[0];
        var sm = me.getView().down('#mainGrid').getSelectionModel().getSelection()[0];

        if (sm) {
            sm.set('ACT_REP_CODE', record.get('ACT_CODE').trim());
            sm.set('ACT_REP_NAME', record.get('ACT_NAME').trim());
        }
    },

    onRegCheck: function (gridMain, storeMain) {
        //유효성 검사var record = store.findRecord('GBN_CODE', value);

        for (var i = 0; i < storeMain.getCount(); i++) {
            var record = storeMain.getAt(i);
            var USE_FLAG = record.get('USE_FLAG');
            var ACT_USE_FLAG = record.get('ACT_USE_FLAG');
            var VOTE_FLAG = record.get('VOTE_FLAG');

            if (record.get('ACT_CODE') == '' || record.get('ACT_CODE') == 'NewCode') {
                showToast('알림', '계정코드 가 입력되지 않았습니다');
                record.set('ACT_CODE', '');
                onCellEditFocus(i, 0, gridMain);
                return;
            } else if (record.get('ACT_NAME') == '') {
                showToast('알림', '계정명이 입력되지 않았습니다.');
                onCellEditFocus(i, 1, gridMain);
                return;
            } else if (record.get('ACT_DC_FLAG') == '') {
                showToast('알림', '차대구분이 입력되지 않았습니다.');
                onCellEditFocus(i, 4, gridMain);
                return;
            }

            if (record.dirty) {
                var ACT_NAME = record.get('ACT_NAME');
                if (VOTE_FLAG == true && ACT_USE_FLAG == false) {
                    showToast(
                        '알림',
                        '"' + ACT_NAME + '"의 지출결의사용은 전표입력계정이 선행체크되어야 체크하여 저장가능합니다.'
                    );
                    return;
                } else if (VOTE_FLAG == true && USE_FLAG == false) {
                    showToast(
                        '알림',
                        '"' + ACT_NAME + '"의 지출결의사용은 계정사용이 선행체크되어야 체크하여 저장가능합니다.'
                    );
                    return;
                }
            }
        }
        isThere = true;
    },
    onReg: function () {
        var me = this;

        //메인현황 스토어
        var gridMain = me.getView().down('#mainGrid');
        var storeMain = gridMain.getStore();

        //디테일 스토어
        var gridDetail = me.getView().down('#detailGrid2');
        var storeDetail = gridDetail.getStore();

        //적요 스토어
        var gridJukyo = me.getView().down('#jukyoGrid');
        var storeJukyo = gridJukyo.getStore();

        //값유효성
        isThere = false;
        me.onRegCheck(gridMain, storeMain);
        if (!isThere) {
            return;
        }

        //계정별 관리항목부터 저장
        var modifiedRecords = storeDetail.getModifiedRecords(); //수정여부 확인
        var removedRecords = storeDetail.getRemovedRecords(); //삭제여부 확인
        var modifiedRecordsJukyo = storeJukyo.getModifiedRecords(); //수정여부 확인
        var removedRecordsJukyo = storeJukyo.getRemovedRecords(); //삭제여부 확인

        //관리항목이 수정되지않았거나,
        //적요항목이 수정되지않았을 경우(적요사항조건=> '개수(0)' or '개수(1) & 빈row' or '수정레코드없을 때') ==> 빈row를 추가해주는 부분떄문에 modified가 인식되어;;조건이 많음.
        if (
            modifiedRecords.length == 0 &&
            removedRecords.length == 0 &&
            ((modifiedRecordsJukyo.length == 0 && removedRecordsJukyo.length == 0) ||
                (storeJukyo.getCount() == 1 &&
                    storeJukyo.findRecord('JY_SEQ', 0) &&
                    storeJukyo.findRecord('JY_SEQ', 0).get('JY_CONTENT') == ''))
        ) {
            //메인저장
            me.onMainReg(gridMain, storeMain);
        } else {
            me.onJukyoReg();
            me.onJiChuloReg();
        }
    },

    onMainReg: function (gridMain, storeMain) {
        var me = this;

        //계정별 내용수정사항 체크
        var modifiedRecords = storeMain.getModifiedRecords(); //메인스프레드수정여부 확인
        var removedRecords = storeMain.getRemovedRecords(); //메인스프레드 삭제여부 확인

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            //메인수정사항도 없음
            showToast('알림', '변경된 내역이 없습니다.');
            return;
        }

        //메인수정사항 존재함
        for (var i = 0; i < storeMain.getCount(); i++) {
            var record = storeMain.getAt(i);

            if (record.dirty) {
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');
            }
        }

        storeMain.sync({
            success: function () {
                showToast('알림', '저장 하였습니다.');
                storeMain.reload();
                gridMain.getSelectionModel().select(me.rSelect);
            },
            callback: function () {
                me.onJukyoReg();
                me.onJiChuloReg();
            },
        });
    },

    onJiChuloReg: function () {
        var me = this;
        var grid = me.getView().down('#detailGrid2');
        var store = grid.getStore();

        // for (var i = 0; i < store.getCount(); i++) {
        //     var record = store.getAt(i);
        //     console.log(record);
        //     if (record.dirty) {
        //         record.set('OPMAN_CODE', gUserId);
        //         record.set('IUD', 'IU');
        //     }
        // }

        store.each(function (record) {
            // 🔥 그리드에 값은 있는데 dirty가 아닌 경우가 핵심 문제
            // → set을 한 번이라도 해줘야 서버로 넘어감
            record.set({
                ACT_CODE: record.get('ACT_CODE'),
                COL_SEQ: 0,
                COL_NAME: record.get('COL_NAME'),
                COL_DESC: record.get('COL_DESC'),
                DEPT_DESC: record.get('DEPT_DESC'),
                AMT_LIMIT: record.get('AMT_LIMIT'),
                CONFIRM_DESC: record.get('CONFIRM_DESC'),
                REMARK: record.get('REMARK'),
                DELETE_FLAG: record.get('DELETE_FLAG'),

                // 공통 저장 컬럼
                OPMAN_CODE: gUserId,
                IUD: 'IU',
            });
        });

        store.sync({
            success: function () {
                me.onView();
            },
            callback: function () {},
        });
    },
    onDelete_grid02_row: function (grid, rowIndex) {
        //지출결의 세부내역 삭제
        var me = this;
        var grid = me.getView().down('#detailGrid2');
        var store = grid.getStore();

        Ext.MessageBox.show({
            title: '알림',
            msg: '등록된 지출결의 세부정보를 삭제하시겠습니까?',
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
                yes: '예(Y)',
                no: '아니요(N)',
            },
            fn: function (btn) {
                if (btn == 'yes') {
                    for (var i = 0; i < store.getCount(); i++) {
                        var record = store.getAt(i);
                        record.set('OPMAN_CODE', gUserId);
                        record.set('IUD', 'D');
                    }

                    store.sync({
                        success: function () {
                            showToast('알림', '삭제 하였습니다.');
                            me.onView();
                        },
                        callback: function () {
                            return;
                        },
                    });
                }
            },
        });
    },

    onJukyoReg: function () {
        var me = this;
        var grid = me.getView().down('#jukyoGrid');
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.dirty) {
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');
            }
        }

        store.sync({
            success: function () {
                store.reload();
            },
            callback: function () {},
        });
    },

    onItemContextMenu: function (view, record, item, i, e) {
        var me = this;
        var grid = me.getView().down('#mainGrid');
        var store = grid.getStore();

        //계정코드일 경우에만 메뉴를 나타냄
        if (view.getPositionByEvent(e).column.dataIndex != 'ACT_CODE') {
            return;
        }

        e.preventDefault();

        var menu = view.myMenu,
            store = view.getStore(),
            menuItems = [];

        menu = false;

        //선택된 row와 우클릭한 row가 다를 경우, 우클릭한 row를 선택해준다.
        //계정추가, 정렬변겅은 선택된 row를 기준으로 동작된다.
        if (store.indexOf(grid.getSelectionModel().getSelection()[0]) != i) {
            grid.getSelectionModel().select(i);
        }

        //'관','항','세'일 경우 계정추가, 정렬 변경을 수행할 수 없음.
        var menuAuth =
            record.get('ACT_CODE').substring(5, 7) != '00' ||
            record.get('ACT_CODE').substring(1, 7) == '000000' ||
            record.get('ACT_CODE').substring(2, 7) == '00000'
                ? true
                : false;

        if (!menu) {
            menu = view.myMenu = Ext.widget('menu', {
                //                plain: true,
                items: [
                    {
                        text: '계정 추가',
                        glyph: 'f067@FontAwesome',
                        disabled: menuAuth,
                        handler: function () {
                            me.onMenu_AddAccount();
                        },
                    },
                    {
                        text: '정렬 변경',
                        glyph: 'f0dc@FontAwesome',
                        disabled: menuAuth,
                        handler: function () {
                            me.onAct_Order();
                        },
                    },
                ],
            });
        }

        menu.showAt(e.getXY());
    },

    onMenu_AddAccount: function () {
        var me = this;
        var grid = me.getView().down('#mainGrid');
        //grid.getSelectionModel().select(me.rSelect); //(

        var data = grid.getSelectionModel().getSelection()[0];

        //'세' -> 하위코드를 등록할 수 없음
        if (data.get('ACT_CODE').substring(5, 7) != '00') {
            Ext.Msg.alert('알림', '현재 선택한 계정코드로는 하위코드를 생성할 수 없습니다.<br>상위코드를 선택하세요');
            return;
        }

        //'관', '항' -> 하위코드를 등록할 수 없음
        if (data.get('ACT_CODE').substring(1, 7) == '000000' || data.get('ACT_CODE').substring(2, 7) == '00000') {
            Ext.Msg.alert('알림', '현재 선택한 계정코드로는 하위코드를 생성할 수 없습니다.<br>하위코드를 선택하세요');
            return;
        }

        me.onRowInsert(grid, me.rSelect, 1);
    },

    onAct_Order: function () {
        var me = this;
        var grid = me.getView().down('#mainGrid');
        var sm = grid.getSelectionModel().getSelection()[0];

        //'세' -> 하위코드를 등록할 수 없음
        if (sm.get('ACT_CODE').substring(5, 7) != '00') {
            Ext.Msg.alert('알림', '현재 선택한 계정코드로는 정렬을 수행할 수 없습니다.<br>상위코드를 선택하세요');
            return;
        }

        //'관', '항' -> 하위코드를 등록할 수 없음
        if (sm.get('ACT_CODE').substring(1, 7) == '000000' || sm.get('ACT_CODE').substring(2, 7) == '00000') {
            Ext.Msg.alert('알림', '현재 선택한 계정코드로는 정렬을 수행할 수 없습니다.<br>하위코드를 선택하세요');
            return;
        }

        var win;
        if (!win) {
            win = Ext.create('iPlusERP.view.AC.P0002.FrmAC202_WIN01');
            win.getController().pCtrl = me;
            win.getController().pLocation = '';
            win.getController().pParam1 = sm;
            win.getController().pParam2 = '';
            win.getController().onView();
        }
        win.show();
    },

    //!@
    onKeyPress_SearchActName: function (field, event, options) {
        var me = this;
        var grid = me.getView().down('#mainGrid');
        var store = grid.getStore();

        if (event.getKey() != event.ENTER) {
            //Enter일 경우에만 동작
            return;
        }

        if (field.getValue() != me.searchStr) {
            //검색값이 변경되었다면 배열 초기화 및 검색값 재설정
            //change 이벤트의 반응속도가 느려서 별도의 searchStr 변수를 사용함.
            me.searchStr = field.getValue();
            me.searchIndexArr = [];

            grid.getView().bufferedRenderer.refreshView(0); //refresh 및 scroll 초기화
            grid.getView().bufferedRenderer.scrollTo(0);
        }

        if (me.searchIndexArr.length == 0) {
            //검색값이 변경되었을 경우 검색index를 생성한다.
            store.each(function (record) {
                var value = record.get('ACT_NAME');
                var result = me.strMarkRedPlus(field.getValue(), value);

                if (value != result) {
                    me.searchIndexArr.push(store.indexOf(record));
                }
            });

            if (me.searchIndexArr.length == 0) {
                //그래도 0이라면, 검색값을 찾지 못함. 종료.
                return;
            }
        } else {
            //첫번째 index를 맨 뒤로 보낸다. 그로인해 항상 0번째 인덱스를 이용해서 찾을 수 있음
            var tmp = me.searchIndexArr.shift();
            me.searchIndexArr.push(tmp);
        }

        grid.getView().bufferedRenderer.scrollTo(me.searchIndexArr[0]); //해당 위치로 스크롤 이동
        grid.getSelectionModel().select(me.searchIndexArr[0]); //선택
    },

    ondrop: function () {
        var me = this;
        var store = me.getViewModel().getStore('store_jukyoList');

        store.each(function (record, index) {
            record.set('VIEW_SEQ', index + 1);
        });
    },

    //	onDelete: function() {
    //		var me = this;
    //		var isThare = false;
    //
    //		var grid = me.getView().down('#detailGrid');
    //		var store = grid.getStore();
    //
    //		isThere = false;
    //		store.each(function(record) {
    //			if (record.get('CHECK_FLAG')) {
    //				isThere = true;
    //				return;
    //			}
    //		});
    //
    //		console.log(isThere);
    //		if (!isThere) {
    //			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
    //			return;
    //		}
    //
    //		//실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
    //		store.each(function(record) {
    //			if (record.get('CHECK_FLAG')) {
    //				record.set('FACTORY_CODE', gFactoryCode);
    //				record.set('EMPLOYEE_NO', gUserId);
    //				record.set('IUD', 'D');
    //				store.remove(record);
    //			}
    //		});
    //
    //		Ext.Msg.alert('알림', '항목을 제거하였습니다.<br> 변경사항 반영하려면 [저장]을 해야합니다..');
    //	},
    //
    //    uploadAfterrender: function(fileObj) {
    //    	console.log('uploadAfterrender');
    //
    //    	fileObj.fileInputEl.set({multiple: 'multiple'})
    //	},
    //
    //	uploadChange: function(btn, e, value) {
    //    	console.log('uploadChange');
    //		var me = this;
    //
    //		var OrderNo = me.getView().down('#regOrderNo').getValue();
    //
    //		if (OrderNo == '') {
    //			Ext.Msg.alert('알림', '수주를 먼저 등록하세요.');
    //			return;
    //		}
    //		var fileType = me.getView().down('#cboFileType').getValue();
    //		console.log(me.getView().down('#cboFileType').getValue());
    //
    //		if (fileType == '' || fileType == null || fileType == 'null') {
    //			Ext.Msg.alert('알림', '접수방법을 먼저 선택하세요.');
    //			return;
    //		}
    //		me.duringFileSelect = true;
    //
    //		upload = btn.fileInputEl.dom,
    //		files = upload.files;
    //
    //		me.arrayDocu = '';
    //		me.NAMES = [];
    //		me.SIZES = [];
    //		me.TYPES = [];
    //		value = '';
    //
    //        if (files) {
    //            for (var i = 0; i < files.length; i++) {
    //				me.NAMES.push(files[i].name);
    //				me.SIZES.push(files[i].size);
    //				me.TYPES.push(getFileType(files[i].name));
    //				value = me.NAMES.join(',');
    //			}
    //        }
    //
    //        btn.fileInputEl = btn.button.fileInputEl;
    //        btn.inputEl.dom.value = value;
    //
    //		delete this.duringFileSelect;
    //
    //		me.onLfn_TSA307F_IUD(OrderNo);
    //	},
    //
    //	onLfn_TSA307F_IUD: function(OrderNo) {
    //
    //		var me = this;
    //
    //		for (var i = 0; i < me.NAMES.length; i++) {
    //
    //			Ext.Ajax.request({
    //				url: ipAddr + '/com/common/jvStoreMax_21',
    //				method: 'GET',
    //				async: false,
    //				params: {
    //					DOCU_CODE: ''
    //				},
    //				success : function(response) {
    //					var obj = JSON.parse(response.responseText);
    //
    //					var DOCU_CODE = obj[0].DOCU_CODE;
    //
    //					var myObj = {
    //							FACTORY_CODE : gFactoryCode,
    //							ORDER_NO : OrderNo,
    //							ORDER_FILE_SEQ : "0" ,
    //							DOCU_CODE : DOCU_CODE,
    //							FILE_TYPE :  me.getView().down('#cboFileType').getValue(),
    //							ATTACH_FILE_NAME: me.NAMES[i],
    //							FILE_EXTENTION: me.TYPES[i].toLowerCase(),
    //							SAVE_PATH : '',
    //							OPMAN_CODE: gUserId,
    //							IUD: 'IU'
    //						}
    //
    //						console.log(myObj);
    //
    //						Ext.Ajax.request({
    //							url: ipAddr + '/com/SA/WSA300/jvWSA311_05_IUD',
    //							method: 'POST',
    //							async: false,
    //							params: {
    //								data: Ext.util.JSON.encode(myObj)
    //							},
    //							success : function(response) {
    //								if (i == 0) {
    //									vDocCode = DOCU_CODE;
    //								} else {
    //									vDocCode += ',' + DOCU_CODE;
    //								}
    //
    //								me.arrayDocu = vDocCode;
    //								console.log(me.arrayDocu);
    //
    //								me.ftpSubmit(OrderNo);
    //							},
    //							failure : function(){
    //								Ext.Msg.alert('알림', '접수방법 등록에 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
    //								return;
    //							}
    //						});
    //				}
    //			});
    //
    //
    //		}
    //	},
    //
    //	ftpSubmit: function(OrderNo) {
    //		var me = this;
    //		console.log(ipAddr + '/com/etc/jvFileUpload?DOCU_CODE=' + me.arrayDocu + '&GUBUN_CODE=03');
    //		var form = this.getView().down('#form_Docu').getForm();
    //		form.submit({
    //			url: ipAddr + '/com/etc/jvFileUpload?DOCU_CODE=' + me.arrayDocu + '&GUBUN_CODE=03',
    //			waitMsg: '파일 업로드중..',
    //			success: function(fp, res) {
    //				showToast('알림', '파일을 업로드 하였습니다.');
    //				me.getView().down('filefield').fileInputEl.set({multiple: 'multiple'});
    //				me.onFileView(OrderNo);
    //			},
    //			failure: function(response, request) {
    //				Ext.Msg.alert('알림', '첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
    //				me.getView().down('filefield').fileInputEl.set({multiple: 'multiple'});
    //
    //				var vStr = me.arrayDocu.split(',');
    //				for (var i=0; i<vStr.length; i++) {
    //					var myObj = {
    //						ORDER_NO: OrderNo,
    //						FILE_TYPE: '',
    //						ORDER_FILE_SEQ : 0 ,
    //						DOCU_CODE: vStr[i],
    //						ATTACH_FILE_NAME: '',
    //						FILE_EXTENTION : '',
    //						SAVE_PATH : '',
    //						OPMAN_CODE: gUserId,
    //						IUD: 'D'
    //					}
    //
    //					Ext.Ajax.request({
    //						url: ipAddr + '/com/SA/WSA300/jvWSA311_05_IUD',
    //						method: 'POST',
    //						async: false,
    //						params: {
    //							data: Ext.util.JSON.encode(myObj)
    //						},
    //						success : function(response) {
    //							me.onFileView(OrderNo);
    //						},
    //						failure : function(){
    //							Ext.Msg.alert('알림', '접수방법을 삭제하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
    //							me.onFileView(OrderNo);
    //							return;
    //						}
    //					});
    //				}
    //
    //				me.arrayDocu = '';
    //			}
    //		});
    //	},
    //
    //	onOpenDocu: function(grid, rowIndex, colIndex) {
    //		var me = this;
    //
    //		grid.getSelectionModel().select(rowIndex);
    //		var sm = grid.getSelectionModel().getSelection()[0];
    //
    //		var win;
    //		if (!win) {
    //			win = Ext.create('iPlusERP.view.common.window.FrmSY109_Window');
    //			win.getController().onSetView_04(this, sm.get('ORDER_NO').trim(), '', sm.get('DOCU_CODE').trim());
    //		}
    //		win.show();
    //	},
    //	onDelDocu: function(grid, rowIndex, colIndex) {
    //		var me = this;
    //
    //		grid.getSelectionModel().select(rowIndex);
    //		var sm = grid.getSelectionModel().getSelection()[0];
    //		var store = grid.getStore();
    //
    //	    console.log(sm);
    //		if (sm) {
    //			Ext.MessageBox.show({
    //				title:'알림',
    //				msg: '이 파일을 삭제하시겠습니까? <br><i class="fa fa-file-o" aria-hidden="true" style="padding:10px 0 0 0;font-size:14px;"></i>&nbsp' + sm.get('DOCU_NAME'),
    //				buttons: Ext.Msg.YESNO,
    //				icon: Ext.MessageBox.WARNING,
    //				buttonText:{
    //					yes: '예(Y)',
    //					no: '아니요(N)'
    //				},
    //				fn: function(btn){
    //					if (btn == 'yes'){
    //						sm.set('OPMAN_CODE', gUserId);
    //						sm.set('IUD', 'D');
    //						store.remove(sm);
    //					    store.sync({
    //					    	success: function() {
    //					    		showToast('알림', '삭제 하였습니다.');
    //					    	},
    //					    	callback: function() {
    //					    		store.reload();
    //					    	}
    //					    });
    //					}
    //				}
    //			});
    //		}
    //	},
    //
});
