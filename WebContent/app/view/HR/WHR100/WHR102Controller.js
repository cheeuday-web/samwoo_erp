/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 부서등록
 * 파  일  명 : WHR102Controller
 * 작  성  자 : 조예찬
 * 작  성  일 : 2024.04.12
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 2024.04.17
 *       - 수정자   : 김유진
 *       - 수정내역 : 

 * 설      명 : 임직원등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR100.WHR102Controller', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WHR102',

    rSelectRecord: false,

    init: function () {
        this.control({
            WHR102_VW: {
                boxready: 'onBoxReady',
            },
            'WHR102_VW #treePanel': {
                itemcontextmenu: 'onitemcontextmenu_01', // 메뉴
                select: 'onSelect',
                cellclick: 'onCellClickDept',
                drop: 'ondrop',
            },
        });
        // this.onInit();
    },

    onBoxReady: function () {
        var me = this;
        me.getView().down('#WHR102_VW_cboFactory').setValue(gFactoryCode);

        me.onView();
    },

    onView: function () {
        var me = this;

        me.onTreeView();
    },

    onTreeView: function () {
        var me = this;
        var store = Ext.create('Ext.data.TreeStore', {
            type: 'tree',
            rootVisible: true,
            root: {
                expanded: true,
                glyph: 'f0e8',
                text: gCompanyName,
                id: '150008', // 삼우전자정밀 code 값 보여주기 위해 추가
            },
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetDepartment',
                reader: {
                    type: 'json',
                    rootProperty: 'children',
                },
            },
            listeners: {
                load: function (dataStore, rows, bool) {
                    me.getView().down('treepanel').setStore(store);
                },
                scope: this,
            },
        });
    },

    onReg: function () {
        var me = this;

        var store = me.getViewModel().getStore('storeWHR102_02');
        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인

        if (modifiedRecords.length == 0) {
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
            return;
        }

        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR102_02_IUD',
            params: {
                WHR112VO: Ext.encode(me.onItemsHHR112()),
            },
            success: function (response) {
                var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                // obj안에는 json으로부터 받은 정보가 들어있다. 성공여부,메시지
                me.getView().getEl().unmask(); // 로딩창 해제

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
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    onItemsHHR112: function () {
        var me = this;

        var item = [];
        var store = me.getView().down('#grid_01').getStore();
        var treepanel = me.getView().lookup('treepanel');

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('DEPARTMENT_HEAD_FLAG') == '1') {
                // 부서장
                var sm = treepanel.getSelectionModel().getSelection()[0];
                sm.set('DEPARTMENT_HEAD', rec.get('EMPLOYEE_NO'));
                sm.set('DEPARTMENT_HEAD_NAME', rec.get('BASE_NAME'));
                break;
            }
        }

        return item;
    },

    // 우클릭 메뉴
    onitemcontextmenu_01: function (view, record, item, index, e, eOpts) {
        var me = this;

        e.stopEvent();
        let menu = Ext.create('Ext.menu.Menu', {
            items: [
                {
                    text: replaceLocale('새부서 등록'), //새부서
                    iconCls: 'x-fas fa-plus',
                    handler: function (menu) {
                        var win = Ext.create('iPlusERP.view.HR.WHR100.WHR102_WIN01'); //부서생성 win창
                        win.getController().pCtrl = me;
                        win.getController().rSelectRecord = record;
                        win.getController().rMenuType = '01';
                        win.show();
                        win.on('close', function () {
                            me.onView();
                        });
                    },
                },
                {
                    text: replaceLocale('부서 편집'),
                    iconCls: 'x-fas fa-file-word',
                    handler: function (menu) {
                        var win = Ext.create('iPlusERP.view.HR.WHR100.WHR102_WIN01'); //부서생성 win창
                        win.getController().pCtrl = me;
                        win.getController().rSelectRecord = record;
                        win.getController().rMenuType = '02';
                        win.show();
                        win.on('close', function () {
                            me.onView();
                        });
                    },
                },
                {
                    text: replaceLocale('부서 삭제'), // TO_DO : 여기서 바로 삭제기능을 추가한다.
                    iconCls: 'x-fas fa-trash-alt',
                    handler: function (menu) {
                        me.onDeleteDept();
                    },
                },
            ],
        });

        menu.showAt(e.getXY());
    },

    // 우클릭 메뉴 부서삭제
    onDeleteDept: function () {
        var me = this;

        // 삭제할 부서 관련 셋팅
        me.rSelectRecord.set('OPMAN_CODE', gUserId);
        me.rSelectRecord.set('FACTORY_CODE', gFactoryCode);
        me.rSelectRecord.set('FACTORY_NAME', gCompanyName);
        me.rSelectRecord.set('IUD', 'D');

        Ext.MessageBox.show({
            title: replaceLocale(TITLE_INFO),
            msg: replaceLocale(MESSAGE_DELETE_GRID),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            fn: function (btn) {
                if (btn == 'yes') {
                    me.getView().getEl().mask('데이터 처리중..');

                    Ext.Ajax.request({
                        method: 'POST',
                        url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR102_01_IUD',
                        params: {
                            data: Ext.encode(me.rSelectRecord.data),
                        },
                        success: function (response) {
                            me.getView().getEl().unmask();

                            var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                            if (obj && obj.success == 'false') {
                                Ext.MessageBox.show({
                                    title: TITLE_ERROR,
                                    msg: obj.message,
                                    icon: Ext.MessageBox.ERROR,
                                    button: Ext.Msg.OK,
                                });
                                return;
                            }

                            showToast(TITLE_INFO, MESSAGE_DELETE);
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

    onSelect: function (rowModel, record, index, eOpts) {
        var me = this;
        me.rSelectRecord = record;
    },

    onbeforedrop: function (node, data, overModel, dropPosition, dropHandlers) {
        var me = this;

        dropHandlers.wait = true;

        var treepanel = this.getView().lookup('treepanel');

        var sm = treepanel.getSelectionModel().getSelection()[0];
        if (overModel.get('depth') != data.records[0].get('depth')) {
            dropHandlers.cancelDrop();
            Ext.Msg.alert('알림', '동일한 레벨이 아닙니다.');
            return;
        }
        dropHandlers.processDrop();
    },

    ondrop: function (node, data, overModel, dropPosition) {
        var me = this;

        var treepanel = this.getView().lookup('treepanel');
        var store = treepanel.getStore();
        var sm = treepanel.getSelectionModel().getSelection()[0];

        var pNode = sm.parentNode;

        //		pNode.eachChild (function (n) {
        //			var cnt = 1;
        //			pNode.cascadeBy (function (n) {
        //				if (pNode.get('id') == n.get('parentId')) {
        //		            n.set('VIEW_SEQ', cnt++);
        //		            n.set('OPMAN_CODE', gUserId);
        //		            n.set('IUD', 'IU');
        //				}
        //	        });
        //	    });

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            rec.set('VIEW_SEQ', i + 1);
            rec.set('OPMAN_CODE', gUserId);
            rec.set('IUD', 'IU');
        }
        store.sync();
    },

    onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
        var me = this;

        var column = checkcolumn.dataIndex + '_FLAG';

        var tf_02 = this.getView().down('#tf_02').getValue();
        if (tf_02 == 'root' && column == 'DEPARTMENT_HEAD_FLAG') {
            return false;
        }

        var store = this.getView().down('#grid_01').getStore();

        var rec = store.getAt(rowIndex);
        if (checked) {
            if (rec.get(column) == '1') {
                rec.set(column, '0');
                if (column == 'DEPARTMENT_HEAD_FLAG') {
                    rec.set('DEPARTMENT_HEAD_CODE', '');
                }
            } else {
                rec.set(column, '1');
                if (column == 'DEPARTMENT_HEAD_FLAG') {
                    rec.set('DEPARTMENT_HEAD_CODE', rec.get('EMPLOYEE_NO'));
                }
            }
        } else {
            if (rec.get(column) == '1') {
                rec.set(column, '0');
                if (column == 'DEPARTMENT_HEAD_FLAG') {
                    rec.set('DEPARTMENT_HEAD_CODE', '');
                }
            } else {
                rec.set(column, '1');
                if (column == 'DEPARTMENT_HEAD_FLAG') {
                    rec.set('DEPARTMENT_HEAD_CODE', rec.get('EMPLOYEE_NO'));
                }
            }
        }
        rec.set('IUD', 'IU');

        if (column == 'DEPARTMENT_HEAD_FLAG') {
            store.each(function (rec) {
                var record = store.getAt(rowIndex);
                if (rec != record) {
                    rec.set(column, '0');
                    rec.set('DEPARTMENT_HEAD_CODE', '');
                    rec.set('IUD', 'IU');
                }
            });
        }
    },

    onrenderer_storeCombo_01: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('storeCOMBO_01');
        var record = store.findRecord('CODE_ID', value);
        if (record) {
            value = record.get('CODE_NAME');
        }

        if (isEmpty(value)) {
            value = '';
        }
        return value;
    },

    onedit: function (e, editor) {
        var store = this.getView().down('#treepanel').getStore();

        editor.record.set('IUD', 'IU');
        store.sync();
    },

    //라디오 버튼 클릭시 조회
    onchange: function (radio, newValue, oldValue, eOpts) {
        var me = this;
        var rValue_01,
            rValue_02,
            id = '';
        var treepanel = me.getView().lookup('treepanel');
        var sm = treepanel.getSelectionModel().getSelection()[0];
        var store = me.getViewModel().getStore('storeWHR102_02');

        if (newValue.rb_01 == '1') {
            rValue_01 = '1';
            rValue_02 = '0';
        } else if (newValue.rb_01 == '2') {
            rValue_01 = '0';
            rValue_02 = '1';
        } else if (newValue.rb_01 == '3') {
            rValue_01 = '0';
            rValue_02 = '0';
        }

        id = sm ? sm.get('id') : '';

        store.load({
            params: {
                BASE_NAME: '',
                DEPARTMENT_CODE: id == 'root' ? '' : id,
                DEPARTMENT_NAME: '',
                CHECK_01: rValue_01,
                CHECK_02: rValue_02,
            },
            callback: function (records, operation, success) {
                if (success) {
                }
            },
        });
    },

    onCellClickDept: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        // 삼우전자정밀(주) 코드값도 셋팅하기 위해 주석처리함
        // if (record.get('depth') == 0) {
        // 	return;
        // }
        const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

        if (dataIndex == 'id') {
            me.onViewDetail(record); //디테일 조회
        }
    },

    // 디테일 조회
    onViewDetail: function (record) {
        var me = this;

        var store = me.getViewModel().getStore('storeWHR102_02');

        if (record.get('DEPT_NM')) {
            var dateString = record.get('CHANGE_DATE'); // 생성일ㄴ
            var formatDate = dateString ? dateString.replace(/(\d{4})(\d{2})(\d{2})/, '$1/$2/$3') : '';
        }

        me.getView().down('#tf_01').setValue(record.get('DEPT_NM'));
        me.getView().down('#tf_02').setValue(record.get('id'));
        me.getView().down('#tf_03').setValue(formatDate);

        var radio = me.getView().down('#radioGroup').getValue();
        if (radio.rb_01 == '1') {
            rValue_01 = '1';
            rValue_02 = '0';
        } else if (radio.rb_01 == '2') {
            rValue_01 = '0';
            rValue_02 = '1';
        } else if (radio.rb_01 == '3') {
            rValue_01 = '0';
            rValue_02 = '0';
        }

        store.load({
            params: {
                BASE_NAME: '',
                DEPARTMENT_CODE: record.get('id') == 'root' ? '' : record.get('id'),
                DEPARTMENT_NAME: '',
                CHECK_01: rValue_01,
                CHECK_02: rValue_02,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    //grid.setStore(store);
                }
            },
        });
    },
});
