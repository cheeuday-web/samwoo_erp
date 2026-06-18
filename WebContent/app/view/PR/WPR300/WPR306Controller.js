/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > BOM 구매요청등록
 * 파  일  명 : WPR306Controller
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : BOM 구매요청등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR300.WPR306Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR306',

  rSelect: 0,
  rRecord: false,
  rSelectKey: false,
  rOrderGubuns: '',

  init: function () {
    this.control({
      WPR306_VW: {},
      'WPR306_VW #grid_Order': {
        select: this.onSelect,
      },
      'WPR306_VW #grid_BOM': {
        edit: this.onEdit,
      },
      'WPR306_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WPR306_VW fieldset textfield': {
        specialkey: this.onKeyPress,
      },
      'WPR306_VW button': {
        click: this.onBtn_Click,
      },
      'WPR306_VW #tf_Search': {
        change: this.onChange,
      },
    });

    //        onSetCommonCombo(this, 'storeCombo_OrderGbn', '504');
    //        onSetCommonCombo(this, 'storeCombo_Plant', '132'); // 사업장
    //
    //        this.rOrderGubuns = ['1,3']
    //        this.getView().down('#cboOrderGbn2').setValue(['1', '3']);
    //
    //        this.onSet_Factory();
    this.getView().down('#cboPlant').setValue(['001', '002', '003']); // 사업장
    // this.getView().down('#cboOrderGbn2').setValue(['1', '3']); // 회계구분
  },

  onSet_Factory: function () {
    var me = this;

    // me.getView().down('#cboPlant').setValue(gPlantCode);
    me.getView().down('#tf_OUT_BASE_NAME').setValue(gBaseName);
    me.getView().down('#tf_OUT_BASE_NAME02').setValue(gBaseName);
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onSet_cboStore_Factory: function () {
    //사업장
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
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

  onSelect: function (rowModel, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;

    me.onView_BOM();
    //        me.onView_REQ();

    //        console.log(record);
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_Order');
    var store = me.getViewModel().getStore('gridStore_Order');

    var storeBom = me.getViewModel().getStore('gridStore_BOM');

    storeBom.removeAll();
    storeBom.add([]);

    store.load({
      params: {
        ORDER_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        ORDER_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        DELIVERY_DATE_FROM: me
          .getView()
          .down('#df_Search02_FromDate')
          .getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd'
            )
          : '',
        DELIVERY_DATE_TO: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd'
            )
          : '',
        ORDER_NO: me.getView().down('#serchOrderNo').getValue(),
        serchCustName: me.getView().down('#serchCustName').getValue(),
        SearchItem: me.getView().down('#SearchItem').getValue(),
        // PLANT_CODE: me.getView().down('#cboPlant').getValue() ? me.getView().down('#cboPlant').getValue() : '',
        // ORDER_GUBUN: me.rOrderGubuns,
        PLANT_CODE: me.getView().down('#cboPlant').getValue().toString(),
        ORDER_GUBUN: me.getView().down('#cboOrderGbn2').getValue().toString(),
        AUDIT_GUBUN: me.getView().down('#combo_audit').getValue(),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var record = store.findRecord(
            'ORDER_KEY',
            me.rRecord ? me.rRecord.get('ORDER_KEY') : ''
          );
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getSelectionModel().select(me.rSelect);
        }
		
      },
    });
  },

  onView_BOM: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = me.getViewModel().getStore('gridStore_BOM');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        P_ITEM_CODE: me.rRecord.get('ITEM_CODE'),
        P_NEED_QTY: me.rRecord.get('PRODPLAN_QTY'),
        STR_CUR_DATE: Ext.util.Format.date(
          me.rRecord.get('DELIVERY_DATE'),
          'Ymd'
        ),
        //                ORDER_SEQNO: me.rRecord.get('M_ORDER_SEQNO'),
        //                PLANT_CODE: (me.getView().down('#cboPlant').getValue() ? me.getView().down('#cboPlant').getValue() : ''),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onView_BOM2();
            return;
          }

          var displayField = me.getView().down('#display_BOM_Count');
          if (displayField) {
            displayField.setValue(
              '총 구성품 수 : <span style="color: blue; font-weight: bold;" data-qtip="구성품의 총 개수입니다.">' +
                records.length +
                '</span> 개'
            );
          }
        }
		else {
            // 조회 실패 시 기존 레코드 모두 삭제
            this.removeAll();
            Ext.Msg.alert('알림', '데이터 조회 중 오류가 발생하여 내역을 초기화합니다.');
        }
      },
    });
  },

  onView_BOM2: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = me.getViewModel().getStore('gridStore_BOM2');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        T_ORDER_NO: me.rRecord.get('M_ORDER_NO'),
        T_ORDER_HISTNO: me.rRecord.get('M_ORDER_HISTNO'),
        T_ORDER_SEQNO: me.rRecord.get('M_ORDER_SEQNO'),
        STR_CUR_DATE: Ext.util.Format.date(
          me.rRecord.get('DELIVERY_DATE'),
          'Ymd'
        ),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          //                    if (records.length > 0) {
          //                        var gridStore = grid.getStore();
          ////                        gridStore.loadData(records, true); // 기존 데이터 유지하고 추가
          //                         gridStore.loadData(records);  // 기존 데이터 제거하고 새 데이터로 대체
          //                    }
          var gridStore = grid.getStore();
          //                   gridStore.loadData(records, true); // 기존 데이터 유지하고 추가
          gridStore.loadData(records); // 기존 데이터 제거하고 새 데이터로 대체

          var displayField = me.getView().down('#display_BOM_Count');
          if (displayField) {
            displayField.setValue(
              '총 구성품 수 : <span style="color: blue; font-weight: bold;">' +
                records.length +
                '</span >개'
            );
          }
        }
      },
    });
  },

  onView_REQ: function () {
    var me = this;

    var grid = me.getView().down('#grid_REQ');
    var store = me.getViewModel().getStore('gridStore_REQ');
    store.load({
      params: {
        FACTORY_CODE: me.rRecord.get('FACTORY_CODE'),
        ORDER_NO: me.rRecord.get('M_ORDER_NO'),
        ORDER_HISTNO: me.rRecord.get('M_ORDER_HISTNO'),
        ORDER_SEQNO: me.rRecord.get('M_ORDER_SEQNO'),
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

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_Order');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '수주현황 리스트',
        fileName: '수주현황 리스트.xlsx',
        includeSummary: true,
      });
    }
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 접수일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 반출일 적용
        break;
      }
      case 'btn_Apply3': {
        me.onBtn_Menu_Click(btn); // 반입일 적용
        break;
      }
      case 'btn_Apply4': {
        me.onBtn_Menu_Click(btn); // 반입일 적용
        break;
      }
      case 'btn_Search': {
        me.onView_SearchField(btn); // 검색어로 조회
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
      case 'btn_Move_WSA311': {
        me.onBtn_Move_WSA311(btn); // 수주등록으로 이동
        break;
      }
      case 'btn_AddMaterial': {
        me.onBtn_AddMaterial(btn); // 품목 추가
        break;
      }
    }
  },

  onBtn_AddMaterial: function (btn) {
    var me = this;

    var win;

    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.AddMaterial');
      win.getController().pCtrl = me;
      win.getController().pLocation = me.getView().down('#grid_REG');
      win.getController().pParam1 = '';
      win.getController().pParam2 = '';
      //			win.getController().onView();
    }
    win.show();
  },

  onSetMultiMaterial: function (grid, pStore) {
    var me = this;
    var store = me.getView().down('#grid_REG').getStore();
    var MaterialNames = '';
    var NowDate = Ext.util.Format.date(
      me.getView().down('#tf_OUT_DATE02').getValue(),
      'Ymd'
    );

    pStore.each(function (record, index) {
      //내려받으려는 제품이 현재 추가되어있는 제품인지를 확인함
      var cnt = 0;

      for (var i = 0; i < store.getCount(); i++) {
        var Drecord = store.getAt(i);

        if (Drecord.get('MATERIAL_CODE') == record.get('MATERIAL_CODE')) {
          if (MaterialNames == '') {
            MaterialNames = record.get('MATERIAL_NAME');
          } else {
            MaterialNames = MaterialNames + ',' + record.get('MATERIAL_NAME');
          }

          cnt = cnt + 1;
        }
      }

      //같은제품이 존재하지 않는 경우에만 레코드 add
      if (cnt == 0) {
        record.set('FACTORY_CODE', gFactoryCode);
        record.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
        record.set('MATERIAL_FLAG', record.get('MATERIAL_FLAG'));
        record.set('MATERIAL_SPEC', record.get('MATERIAL_SPEC'));
        record.set('UNIT_NAME', record.get('UNIT_NAME'));
        record.set('LEAD_TIME', record.get('LEAD_TIME'));
        record.set('LOCATION', record.get('LOCATION'));
        record.set(
          'DELIVERY_DATE',
          me.getView().down('#tf_OUT_DATE02').getValue()
        );
        record.set('USE_CODE', '001');
        record.set('USE_NAME', '생산');
        record.set('DELETE_FLAG', '0');
        record.set('SAVE_TIME_STOCK_QTY', record.get('NOW_QTY'));
        record.set('PURCHASE_SEQNO', 0);
        record.set('ESTIMATE_COMPANY', '');
        record.set('REFERENCE', '');
        record.set('PURCHASE_QTY', 0);
        record.set('REQ_QTY', 0);
        record.set('EMERGENCY_FLAG', false);
        //				me.onMaterialJaeGo(record,record.get('MATERIAL_CODE'));
        Ext.Ajax.request({
          url:
            Ext.manifest.api_url +
            '/com/common/jvStoreFunction_NowQty_Material',
          async: false,
          params: {
            FACTORY_CODE: gFactoryCode,
            NOW_DATE: NowDate,
            MATERIAL_CODE: record.get('MATERIAL_CODE'),
          },
          success: function (response) {
            var obj = JSON.parse(response.responseText);
            if (Number(obj.length) > 0) {
              record.set('SAVE_TIME_STOCK_QTY', Number(obj[0].NOW_QTY));
            }
          },
          failure: function () {
            Ext.Msg.alert(
              '알림',
              '재고정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
            );
            return;
          },
        });
        record.commit();
        store.add(record);
      }
    });

    //복수 선택된 제품에 대한 알람
    if (MaterialNames != '') {
      //			showToast('알림','선택제품 중 기존에 추가한 ' +cnt+'개의 제품이 있습니다.기존제품은 추가되지 않습니다');
      showToast(
        '알림',
        '선택제품 중 [' + MaterialNames + ']제품은 이미 추가되어있습니다.'
      );
    }
  },

  onBtn_Move_WSA311: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert('알림', '수주내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA311_VW');
    if (!childNode) {
      var xtype = onCreateTap('WSA311_VW', '수주등록');
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(me.rRecord.get('M_ORDER_NO'));
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(me.rRecord.get('M_ORDER_NO'));
    });
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') {
      me.onSet_BtnText(btn, '수주일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '납기일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (
        btn.itemId == 'btn_SearchDate02' ||
        btn.itemId == 'btn_SearchDate03'
      ) {
        fromDate = null;
        toDate = null;
      }
    } else {
      if (gubun == '01') {
        fromDate.setDate(fromDate.getDate() - 1);
      } else if (gubun == '02') {
        fromDate.setDate(fromDate.getDate() - 7);
      } else if (gubun == '03') {
        fromDate.setMonth(fromDate.getMonth() - 1);
      } else if (gubun == '04') {
        fromDate.setFullYear(fromDate.getFullYear() - 1);
      } else if (gubun == '05') {
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);

      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    btn.setText(settingText);

    if (btn.itemId == 'btn_SearchDate04') {
      if (me.rRecord) {
        me.onView_TCS2();
      }
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#serchCustName').getValue(),
      search2 = me.getView().down('#SearchItem').getValue(),
      search3 = me.getView().down('#serchOrderNo').getValue();

    if (search1 || search2 || search3) {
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

    me.getView().down('#serchCustName').setValue('');
    me.getView().down('#SearchItem').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt3 = me.getView().down('#cboOrderGbn2').getValue();

    if (opt1 || opt3) {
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

    me.getView().down('#cboPlant').setValue(['001', '002', '003']);
    me.getView().down('#cboOrderGbn2').setValue([]);
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    if (item) {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  onRenderer_OrderGbn: function (value) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_OrderGbn');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onFocusLeave: function (field) {
    var me = this;

    var grid = field.up('grid');
    var store = grid.getStore();

    store.each(function (record) {
      record.set('WORK_QTY', field.getValue());
    });
  },

  onReg: function () {
    var me = this;

    var tabpanel = me.getView().down('#tabpanel_Main');

    if (tabpanel.getActiveTab().getItemId() == 'form_Main') {
      me.onReg_01();
      //        	me.onReg_OutDetail();
    } else if (tabpanel.getActiveTab().getItemId() == 'form_Main02') {
      me.onReg_02();
    }
  },

  onDelete: function () {
    var me = this;

    me.onDelete_01();
  },
  onDelete_01: function () {
    var me = this;

    Ext.MessageBox.show({
      title: '알림',
      msg: '선택한 제조BOM을 삭제할까요?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          var grid = me.getView().down('#grid_BOM');
          var store = grid.getStore();

          for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            rec.set('FACTORY_CODE', gFactoryCode);
            rec.set('ORDER_NO', me.rRecord.get('M_ORDER_NO'));
            rec.set('ORDER_HISTNO', me.rRecord.get('M_ORDER_HISTNO'));
            rec.set('ORDER_SEQNO', me.rRecord.get('M_ORDER_SEQNO'));
            rec.set('MATERIAL_CODE', me.rRecord.get('ITEM_CODE'));
            //            rec.set('MAT_REQ_QTY', rec.get('MAT_REQ_QTY'));
            rec.set('STOCK_QTY', rec.get('NOW_QTY1'));
            rec.set('MAT_LEVEL', rec.get('BOM_LEVEL'));
            rec.set('VIEW_SEQ', me.rRecord.get('VIEW_SEQ'));
            rec.set('BIGO', rec.get('ETC'));
            rec.set('MAT_REQ_FLAG', 0);
            rec.set('PURCHASE_REQ_NO', '');
            rec.set('OPMAN_CODE', gUserId);
            rec.set('PURCHASE_SEQNO', 0);
            rec.set('IUD', 'D');
          }
          store.sync({
            success: function () {
              showToast('알림', '저장 하였습니다.');

              me.onView();
            },
            callback: function () {},
          });
        }
      },
    });
  },

  onReg_01: function () {
    var me = this;

    //        if (!me.rRecord) {
    //            Ext.Msg.alert('알림', '구매요청 대상을 선택하세요.');
    //            return;
    //        }

    if (!me.onChk_StoreBOM()) {
      // 유효성
      return;
    }

    var form = me.getView().down('#form_Main').getForm(),
      values = form.getFieldValues();

    form.submit({
      url: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_01_IUD',
      params: {
        FACTORY_CODE: gFactoryCode,
        ORDER_DEPT: gDeptCode,
        PLANT_CODE: gPlantCode,
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      },
      waitMsg: '제조BOM 확정 중...',
      success: function (fp, res) {
        var obj = JSON.parse(res.response.responseText);

        showToast('알림', '저장 하였습니다.');

        me.rSelectKey = obj.SERIAL_KEY;

        me.onReg_OutDetail(me.rSelectKey, form); // 디테일 저장
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          '시스템',
          '구매요청 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },

  onRegCheck: function (detailStore) {
    //유효성 검사
    var me = this;

    var REQ_DATE = me.getView().down('#tf_OUT_DATE02').getValue();
    var REQ_NO = '';

    for (var i = 0; i < detailStore.getCount(); i++) {
      var record = detailStore.getAt(i);

      if (record.get('DELIVERY_DATE') < REQ_DATE) {
        showToast('알림', '요청납기일이 작성일보다 이전입니다.');
        isThere = false;
        return;
      } else if (
        record.get('DELIVERY_DATE') == '' ||
        record.get('REQ_QTY') == 0 ||
        record.get('USE_CODE') == ''
      ) {
        showToast('알림', '요청납기일,요청수량,사용용도는 필수입력 사안입니다');
        isThere = false;
        return;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onReg_02: function () {
    var me = this;

    var regReqNo = '';
    var REQ_DATE = Ext.util.Format.date(
      me.getView().down('#tf_OUT_DATE02').getValue(),
      'Ymd'
    );

    //디테일 스토어
    var gridDetail = me.getView().down('#grid_REG');
    var storeDetail = gridDetail.getStore();

    //유효성검사
    isThere = true;
    me.onRegCheck(storeDetail);
    if (!isThere) {
      return;
    }

    //신규저장이 아닌경우
    if (regReqNo != '') {
      me.onDateReg(regReqNo);
      return;
    }

    //신규저장인 경우
    if (regReqNo == '') {
      //신규생성인 경우 선택인덱스는 제일 위쪽 최신행으로
      me.rSelect = 0;
      //신규번호를 생성한다. 함수로 따로 빼면 해당 서버오가는 동안 아래 저장함수가 실행되기 때문에
      //여기에 직접선언
      var store = Ext.getStore('common.store_Function');
      store.load({
        url: Ext.manifest.api_url + '/com/common/jvStoreMax_MainNo',
        params: {
          TABLE: 'TMA103',
          MAIN_COLUMN: 'PURCHASE_REQ_NO',
          DATE: REQ_DATE,
        },
        callback: function (records, op, success) {
          if (success) {
            regReqNo = records[0].get('PURCHASE_REQ_NO');
            console.log('신규요청번호:' + regReqNo);
            me.rSelect = 0;

            me.onDateReg(regReqNo);
          } else {
            Ext.Msg.alert(
              '시스템',
              '구매요청 신규등록이 불가능합니다.<br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
            );
            return;
          }
        },
      });
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onDateReg()
   * 내용설명 : 세부항목저장
   *-------------------------------------------------------------------------*/
  onDateReg: function (regReqNo) {
    var me = this;
    var form = me.getView().down('#form_Main02').getForm();
    var values = form.getFieldValues();

    var REQ_DATE = Ext.util.Format.date(
      me.getView().down('#tf_OUT_DATE02').getValue(),
      'Ymd'
    );
    var RegplantCode = gPlantCode;
    var REQ_EMP_CODE = gUserId;
    var REQ_DEPT_CODE = gDeptCode;
    console.log(regReqNo);

    //디테일 스토어
    var gridDetail = me.getView().down('#grid_REG');
    var storeDetail = gridDetail.getStore();

    if (form.isValid()) {
      //메인저장의 경우
      form.submit({
        url: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR306_04_IUD',
        params: {
          FACTORY_CODE: gFactoryCode,
          PURCHASE_REQ_NO_P: regReqNo,
          REQ_DATE: REQ_DATE,
          OPMAN_CODE: gUserId,
          REQ_EMP_CODE: REQ_EMP_CODE,
          REQ_DEPT_CODE: REQ_DEPT_CODE,
          PLANT_CODE: RegplantCode,
          IUD: 'IU',
        },
        waitMsg: '구매요청 저장중...',
        success: function (fp, res) {
          for (var i = 0; i < storeDetail.getCount(); i++) {
            var record = storeDetail.getAt(i);
            if (record.dirty) {
              record.set('FACTORY_CODE', gFactoryCode);
              record.set('DELIVERY_DATE', REQ_DATE);
              record.set('PURCHASE_REQ_NO', regReqNo);
              record.set('T_ORDER_NO', me.rRecord.get('M_ORDER_NO'));
              record.set('T_ORDER_HISTNO', me.rRecord.get('M_ORDER_HISTNO'));
              record.set('T_ORDER_SEQNO', me.rRecord.get('M_ORDER_SEQNO'));
              record.set('T_ITEM_CODE', record.get('MATERIAL_CODE'));
              record.set('REQ_DATE', REQ_DATE);
              record.set('PLANT_CODE', RegplantCode);
              record.set('IUD', 'IU');
              record.set('OPMAN_CODE', gUserId);
              //                            console.log(record);
            }
          }

          storeDetail.sync({
            success: function () {
              showToast('알림', '저장 하였습니다.');
            },
            callback: function () {
              storeDetail.removeAll();
              storeDetail.clearData();
              me.onView();
            },
          });
        },
        failure: function (response, request) {
          Ext.Msg.alert(
            '시스템',
            '구매요청을 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
          );
          return;
        },
      });
    }
  },

  onChk_StoreBOM: function () {
    var me = this;

    var isThere = false;

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      //            if (rec.get('SELECT')) {
      //                isThere = true;
      //
      //                if (!rec.get('ORDER_QTY')) {
      //                    onCellEditFocus2(i, 'ORDER_QTY', grid);
      //                    return;
      //                }
      //
      //                if (!rec.get('OUT_DATE')) {
      //                    onCellEditFocus2(i, 'OUT_DATE', grid);
      //                    return;
      //                }
      //
      //                if (!rec.get('USE_NAME')) {
      //                    onCellEditFocus2(i, 'USE_NAME', grid);
      //                    return;
      //                }
      //            }
    }

    //        if (!isThere) {
    //            Ext.Msg.alert('알림', '구매요청 대상을 선택하세요.');
    //            return;
    //        }

    return true;
  },

  onReg_OutDetail: function (mainKey, form) {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);
      console.log(mainKey.split('/')[1]);
      rec.set('FACTORY_CODE', gFactoryCode);
      rec.set('ORDER_NO', me.rRecord.get('M_ORDER_NO'));
      rec.set('ORDER_HISTNO', me.rRecord.get('M_ORDER_HISTNO'));
      rec.set('ORDER_SEQNO', me.rRecord.get('M_ORDER_SEQNO'));
      rec.set('MATERIAL_CODE', me.rRecord.get('ITEM_CODE'));
      //            rec.set('MAT_REQ_QTY', rec.get('MAT_REQ_QTY'));
      rec.set('STOCK_QTY', rec.get('NOW_QTY1'));
      rec.set('MAT_LEVEL', rec.get('BOM_LEVEL'));
      rec.set('BIGO', rec.get('ETC'));
      rec.set('MAT_REQ_FLAG', 0);
      rec.set('PURCHASE_REQ_NO', mainKey.split('/')[1]);
      rec.set('OPMAN_CODE', gUserId);
      rec.set('PURCHASE_SEQNO', 0);
      rec.set('IUD', 'IU');

      //            if (rec.get('SELECT')) {
      //                rec.set('FACTORY_CODE', mainKey.split('/')[0]);
      //                rec.set('PURCHASE_REQ_NO', mainKey.split('/')[1]);
      //                rec.set('PURCHASE_SEQNO', 0);
      //                rec.set('OPMAN_CODE', gUserId);
      //                rec.set('IUD', 'IU');
      //            }
    }
    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');

        me.onView();
      },
      callback: function () {},
    });
  },

  onEdit: function (editor, context, eOpts) {
    var me = this;

    // context.record.set('SELECT', true);
    if (context.field === 'BOM_QTY') {
      me.onBOM_QTYEdit(editor, context);
    }
  },
  onBOM_QTYEdit: function () {
    var me = this;
    var grid = me.getView().down('#grid_BOM');
    var store = me.getViewModel().getStore('gridStore_BOM');
    var sm = grid.getSelectionModel().getSelection()[0];

    var bomsum = 0;
    store.each(function (record) {
      bomsum = me.rRecord.get('ORDER_UNIT_QTY') * sm.get('BOM_QTY');
    });

    sm.set('MAT_REQ_QTY', bomsum);
  },
  onChange: function (field, value) {
    var me = this;

    switch (field.itemId) {
      case 'tf_Search': {
        field
          .getTrigger('clear')
          [value && value.length > 0 ? 'show' : 'hide']();

        var grid = me.getView().down('#grid_BOM');
        grid.getView().refresh();
        break;
      }
    }
  },

  onRenderer_Search: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down('#tf_Search').getValue();

    return me.strMarkRedPlus(searchString, value);
  },

  strMarkRedPlus: function (search, subject) {
    // if (regExp_escape(search)) {
    // 	return subject;
    // }
    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>"
    );
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue('');
  },

  onRenderer_merge: function (
    value,
    meta,
    record,
    rowIdx,
    colIdx,
    store,
    view
  ) {
    var first =
        !rowIdx ||
        store.getAt(rowIdx).get('OUTPUT_REQ_NO') !==
          store.getAt(rowIdx - 1).get('OUTPUT_REQ_NO'),
      last =
        rowIdx >= store.getCount() - 1 ||
        store.getAt(rowIdx).get('OUTPUT_REQ_NO') !==
          store.getAt(rowIdx + 1).get('OUTPUT_REQ_NO'),
      row_height = 20,
      padding = 6,
      height = 0,
      i;

    if (first) {
      i = rowIdx + 1;

      while (
        i < store.getCount() &&
        store.getAt(rowIdx) === store.getAt(i).get('OUTPUT_REQ_NO')
      ) {
        i++;
      }

      height = row_height * (i - rowIdx) - padding + 'px';
      meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
    }

    return first ? value : '';
  },

  onRenderer_merge2: function (
    value,
    meta,
    record,
    rowIdx,
    colIdx,
    store,
    view
  ) {
    var first =
        !rowIdx ||
        store.getAt(rowIdx).get('OUTPUT_REQ_NO') !==
          store.getAt(rowIdx - 1).get('OUTPUT_REQ_NO'),
      last =
        rowIdx >= store.getCount() - 1 ||
        store.getAt(rowIdx).get('OUTPUT_REQ_NO') !==
          store.getAt(rowIdx + 1).get('OUTPUT_REQ_NO'),
      row_height = 20,
      padding = 6,
      height = 0,
      i;

    if (first) {
      i = rowIdx + 1;

      while (
        i < store.getCount() &&
        store.getAt(rowIdx) === store.getAt(i).get('OUTPUT_REQ_NO')
      ) {
        i++;
      }

      height = row_height * (i - rowIdx) - padding + 'px';
      meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
    }

    return first ? Ext.util.Format.date(value, 'Y-m-d') : '';
  },
});
