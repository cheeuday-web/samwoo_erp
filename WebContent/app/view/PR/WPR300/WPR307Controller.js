/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > BOM 자재출고의뢰
 * 파  일  명 : WPR307Controller
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : BOM 자재출고의뢰 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR300.WPR307Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR307',

  rSelect: 0,
  rRecord: false,
  rSelectKey: false,
  isThere: true,
  rNowQty: 0,

  init: function () {
    this.control({
      WPR307_VW: {},
      'WPR307_VW #grid_Order': {
        select: this.onSelect,
		cellclick: 'onCellClick_CNT',
      },
      'WPR307_VW #grid_BOM': {
        edit: this.onEdit,
      },
      'WPR307_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WPR307_VW fieldset textfield': {
        specialkey: this.onKeyPress,
      },
      'WPR307_VW button': {
        click: this.onBtn_Click,
      },
      'WPR307_VW #tf_Search': {
        change: this.onChange,
      },
      'WPR307_VW #grid_BOM checkcolumn': {
        checkchange: this.onCheckChange,
        headercheckchange: this.onHeaderCheckChange,
      },
    });

    this.rOrderGubuns = ['1,3'];
    this.getView().down('#cboOrderGbn2').setValue(['1', '2', '3']);

    this.onSet_Factory();
    this.onSet_OutDate();

    this.onSet_Combo_Plant(); // 사업장
    this.onSet_Combo_OrderGbn(); //
  },

  onSet_Factory: function () {
    var me = this;

    //me.getView().down('#cboPlant').setValue(gPlantCode);
  },

  onSet_OutDate: function () {
    var me = this;
    const form = me.getView().down('#form_Main').getForm();

    //		form.findField('OUT_DATE').setMinValue(Ext.Date.add(new Date(), Ext.Date.DAY, -14));
  },
  // tab => grid 수주별 품목정보
      onCellClick_CNT: function (
        view,
        td,
        cellIndex,
        record,
        tr,
        rowIndex,
        e,
        eOpts
      ) {
        var me = this;
        // me.rClickRecord = record;
        me.rRecord = record;
        const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

        if (dataIndex == 'CNT') {
          me.onOpenWindowCNT(); // K/D 정보 win창 열기
        }
      },
      //   tab => grid 수주별 품목정보 => K/D 정보 (win)
      onOpenWindowCNT: function (btn) {
        var me = this;

        if (me.rRecord.get('DIVIDED') && me.rRecord.get('CNT') == undefined) {
          Ext.Msg.alert('알림', '품목을 저장한 후, K/D 정보 설정이 가능합니다.');
          return;
        } else if (me.rRecord.get('CNT') == '설정됨' || me.rRecord.get('DIVIDED')) {
          var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
          win.getController().rSelectRecord = me.rRecord;
          win.getController().rClickRecord = me.rRecord;
          win.getController().rRegFlag = false;
          win.getController().rSearchFlag = false;
          win.show();
        }
      },
  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onSet_Combo_OrderGbn: function () {
    var me = this;
    var store = this.getViewModel().getStore('storeCombo_OrderGbn');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '504',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onSet_Combo_Plant: function () {
    var me = this;
    var store = this.getViewModel().getStore('storeCombo_Plant');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '132',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#cboPlant').setStore(store);
          me.getView().down('#cboPlant').setValue(['001', '002', '003']);
        }
      },
    });
  },

  onSelect: function (rowModel, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;

    me.onView_BOM();
    me.onView_REQ();
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_Order');
    var store = me.getViewModel().getStore('gridStore_Order');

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
        // PLANT_CODE: (me.getView().down('#cboPlant').getValue() ? me.getView().down('#cboPlant').getValue() : ''),
        PLANT_CODE: me.getView().down('#cboPlant').getValue().toString(),
        //                ORDER_GUBUN: me.rOrderGubuns,
        ORDER_GUBUN: me.getView().down('#cboOrderGbn2').getValue().toString(),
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
          var store2 = me.getViewModel().getStore('gridStore_REG');
          store2.clearData();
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
        OUTPUT_REQ_NO: '',
        ORDER_NO: me.rRecord.get('ORDER_NO'),
        ORDER_HISTNO: me.rRecord.get('ORDER_HISTNO'),
        ORDER_SEQNO: me.rRecord.get('ORDER_SEQNO'),
        STR_CUR_DATE: '',
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          var store2 = me.getViewModel().getStore('gridStore_REG');
          store2.clearData();
        }
      },
    });
  },

  onView_REQ: function () {
    var me = this;
    var store2 = me.getViewModel().getStore('gridStore_REG');

    var store = me.getViewModel().getStore('gridStore_REQ');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ORDER_NO: me.rRecord.get('ORDER_NO'),
        ORDER_HISTNO: me.rRecord.get('ORDER_HISTNO'),
        ORDER_SEQNO: me.rRecord.get('ORDER_SEQNO'),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
        store2.clearData();
        var grid = me.getView().down('#grid_REQ');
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
        me.onBtn_AddMaterial(btn);
        break;
      }

      case 'btn_Apply_OutDate': {
        var grid = me.getView().down('#grid_BOM');
        var store = grid.getStore();
        if (store.getCount() === 0) {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('품목을 추가하시기 바랍니다.')
          );
          return;
        }

        for (var i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);
          if (rec.get('SELECT') == true || rec.get('SELECT') == '1') {
            rec.set('OUT_DATE', me.getView().down('#df_OutDate').getValue());
          }
        }
        break;
      }
      case 'btn_Apply_01': {
        var grid = me.getView().down('#grid_BOM');
        var store = grid.getStore();
        if (store.getCount() === 0) {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('품목을 추가하시기 바랍니다.')
          );
          return;
        }

        for (var i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);
          if (rec.get('SELECT') == true || rec.get('SELECT') == '1') {
            rec.set(
              'WAREHOUSE_CODE',
              me.getView().down('#cbo_WareHouse_Req').getValue()
            );
            rec.set(
              'WAREHOUSE_NAME',
              me.getView().down('#cbo_WareHouse_Req').getRawValue()
            );
            rec.set('WL_CODE', '000000');
            rec.set('WL_NAME', '미적용');
          }
        }
        break;
      }
      case 'btn_Apply_UseCode': {
        var grid = me.getView().down('#grid_BOM');
        var store = grid.getStore();

        if (store.getCount() === 0) {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('품목을 추가하시기 바랍니다.')
          );
          return;
        }

        for (var i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);
          if (rec.get('SELECT') == true || rec.get('SELECT') == '1') {
            rec.set('USE_CODE', me.getView().down('#txtUseCode').getValue());
            rec.set('USE_NAME', me.getView().down('#txtUseName').getValue());
          }
        }
        break;
      }
    }
  },

  onBtn_AddMaterial: function (btn) {
    var me = this;
    // var win;
    // if (!win) {
    //     win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
    //     win.getController().pCtrl = me;
    //     win.getController().pLocation = btn.up('grid');
    //     win.getController().pOverapFlag = false;
    //     win.getController().pParam1 = '';
    //     win.getController().pParam2 = '';
    //     win.getController().pParam3 = '';
    // }
    // win.show();
    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.AddMaterial');
      win.getController().pCtrl = me;
      win.getController().pLocation = btn;
      win.getController().pSingleFlag = false;
      win.getController().pParam1 = '';
    }
    win.show();
  },

  onBtn_Move_WSA311: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert('알림', '수주내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('GroupWare');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA312_VW');
    if (!childNode) {
      var xtype = onCreateTap('WSA312_VW', '수주등록');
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

    me.getView().down('#cboPlant').setValue(null);
    me.getView().down('#cboOrderGbn2').setValue(null);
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
  onRegValidCheck: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();
    var rtnValue = true;
    var selectCnt = 0;

    var i = 0;
    store.each(function (record) {
      if (record.get('SELECT')) {
        selectCnt++;
      }
      if (
        record.get('SELECT') == true &&
        (!record.get('ORDER_QTY') || record.get('ORDER_QTY') == 0)
      ) {
        onCellEditFocus2(i, 'ORDER_QTY', grid);

        Ext.Msg.alert('알림', '출고의뢰량을 입력하세요!');
        rtnValue = false;
        return;
      }

      if (
        record.get('SELECT') == true &&
        (!record.get('OUT_DATE') ||
          record.get('OUT_DATE') == null ||
          record.get('OUT_DATE') == '' ||
          record.get('OUT_DATE') == '')
      ) {
        onCellEditFocus2(i, 'OUT_DATE', grid);
        Ext.Msg.alert('알림', '불출요청일 입력하세요!');
        rtnValue = false;
        return;
      }
      i++;
    });

    if (selectCnt == 0) {
      Ext.Msg.alert('알림', '출고의뢰건을 선택하세요!');
      rtnValue = false;
    }
    return rtnValue;
  },
  onGet_OutputReqNo: function () {
    var me = this;
    var OutputReqNo = '';

    if (me.onRegValidCheck() == false) {
      return;
    }

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR307_GET_OUTPUTREQNO',
      params: {
        FACTORY_CODE: gFactoryCode,
      },
      method: 'GET',
      async: false,
      success: function (response) {
        var obj = JSON.parse(response.responseText);
        console.log(obj[0].OUTPUT_REQ_NO);

        me.onDataSave01(obj[0].OUTPUT_REQ_NO);
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '생산지시번호를 가져오는 중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },
  toLocalDate: function(date) {
      if (!date) return null;
      // 타임존 오프셋을 더해서 UTC 변환 시 날짜가 밀리지 않도록 보정
      var offset = date.getTimezoneOffset() * 60000;
      return new Date(date.getTime() - offset);
  },
  onDataSave01: function (pOutputReqNo) {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();
    var matSeq = 0;
    let records = [];

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);
      if (rec.get('SELECT') == true || rec.get('SELECT') == '1') {
        matSeq++;
        rec.set('FACTORY_CODE', gFactoryCode);
        rec.set('OUTPUT_REQ_NO', pOutputReqNo);
        rec.set('REG_DATE', pOutputReqNo);
        rec.set('OUT_DATE', me.toLocalDate(rec.get('OUT_DATE')));
		//rec.set('OUT_DATE', Ext.util.Format.date(rec.get('OUT_DATE'),'Ymd'));
        rec.set('ORDER_CHARGE', gUserId);
        rec.set('ORDER_DEPT', gDeptCode);
        rec.set('CONFIRM_FLAG', '0');
        rec.set('OUTPUT_LINE', '');
        rec.set('ETC', rec.get('REFERENCE'));
        rec.set('CUSTOMER_CODE', '');
        rec.set('OPMAN_CODE', gUserId);
        rec.set('PLANT_CODE', rec.get('PLANT_CODE'));
        rec.set('MAT_SEQ', matSeq);
        rec.set('MAT_CODE', rec.get('MAT_CODE'));
        rec.set('ORDER_QTY', rec.get('ORDER_QTY'));
        rec.set('OUTPUT_FLAG', '0');
        rec.set('OUT_GBN', '003');
        rec.set('USE_CODE', rec.get('USE_CODE'));
        rec.set('WAREHOUSE_CODE', rec.get('WAREHOUSE_CODE'));
        rec.set('T_ORDER_NO', rec.get('T_ORDER_NO'));
        rec.set('T_ORDER_HISTNO', rec.get('T_ORDER_HISTNO'));
        rec.set('T_ORDER_SEQNO', rec.get('T_ORDER_SEQNO'));
        rec.set('T_ITEM_CODE', rec.get('T_ITEM_CODE'));
        rec.set('DRAWING_NO', '');
        rec.set('REFE', rec.get('REFERENCE'));
        rec.set('BOM_VIEW_SEQ', rec.get('BOM_VIEW_SEQ'));
        rec.set('MAT_LEVEL', rec.get('MAT_LEVEL'));
        rec.set('PCODE', rec.get('PCODE'));
        rec.set('BOM_UNIT_QTY', rec.get('BOM_QTY'));
        rec.set('BOM_TOTAL_QTY', rec.get('MAT_REQ_QTY'));
        rec.set('BOM_MAT_SEQ', rec.get('BOM_VIEW_SEQ'));
        rec.set('REQ_GBN_CODE', '');
        rec.set('SUB_MATERIAL_CODE1', rec.get('SUB_MATERIAL_CODE1'));
        rec.set('SUB_MATERIAL_CODE2', rec.get('SUB_MATERIAL_CODE2'));
        rec.set('IUD', 'IU');

        records.push(rec.data);
      }
    }

    console.log(records);

    //if(!records){
    console.log('1111');
    console.log(Ext.util.JSON.encode(records));
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR307_01_IUD',
      method: 'POST',
      async: false,
      params: {
        data: Ext.util.JSON.encode(records),
      },
      waitMsg: '데이터 저장중...',
      success: function (response) {
        Ext.Msg.alert('알림', '저장하였습니다!!');
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '저정에 오류가 발생하였습니다! <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
    //}
  },
  onReg: function () {
    var me = this;

    me.onGet_OutputReqNo();
  },
  onDelete: function () {
    var me = this;

    var tabpanel = me.getView().down('#tabpanel_Main');

    if (tabpanel.getActiveTab().getItemId() == 'grid_REQ') {
      me.onDelete_01();
    }
  },

  onReg_01: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert('알림', '출고의뢰 대상을 선택하세요.');
      return;
    }

    if (!me.onChk_StoreBOM()) {
      // 유효성
      return;
    }

    var form = me.getView().down('#form_Main').getForm(),
      values = form.getFieldValues();

    var value = {
      FACTORY_CODE: gFactoryCode,
      OUTPUT_REQ_NO: '',
      OUT_DATE: Ext.util.Format.date(
        me.getView().down('#tf_Outdate').getValue(),
        'Ymd'
      ),
      ORDER_DEPT: gDeptCode,
      PLANT_CODE: gPlantCode,
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    };

    form.submit({
      url: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR307_01_IUD',
      params: {
        //				data: Ext.util.JSON.encode(value)

        FACTORY_CODE: gFactoryCode,
        OUTPUT_REQ_NO: '',
        OUT_DATE: Ext.util.Format.date(
          me.getView().down('#tf_Outdate').getValue(),
          'Ymd'
        ),
        ORDER_DEPT: gDeptCode,
        PLANT_CODE: gPlantCode,
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      },
      waitMsg: '출고의뢰중...',
      success: function (fp, res) {
        var obj = JSON.parse(res.response.responseText);

        showToast('알림', '저장 하였습니다.');

        me.rSelectKey = obj.SERIAL_KEY;

        me.onReg_OutDetail(me.rSelectKey, form); // 디테일 저장
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          '시스템',
          '출고의뢰 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },

  onDelete_01: function () {
    var me = this;

    var grid = me.getView().down('#grid_REQ');
    var store = grid.getStore();

    var isThere = false;
    var sCnt = 0;
    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('DELETE')) {
        sCnt += 1;
        isThere = true;
      }
    }

    if (!isThere) {
      Ext.Msg.alert('알림', '삭제 대상을 선택하세요.');
      return;
    }

    Ext.MessageBox.show({
      title: '알림',
      msg: '선택한 ' + sCnt + '건의 출고의뢰내역을 삭제할까요?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('DELETE')) {
              rec.set('OPMAN_CODE', gUserId);
              rec.set('IUD', 'D');
            }
          }

          store.sync({
            success: function () {
              showToast('알림', '삭제 하였습니다.');
              me.onView();
            },
            callback: function () {},
          });
        }
      },
    });
  },

  onChk_StoreBOM: function () {
    var me = this;

    var isThere = false;

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('SELECT')) {
        isThere = true;

        if (!rec.get('ORDER_QTY')) {
          onCellEditFocus2(i, 'ORDER_QTY', grid);
          return;
        }

        if (!rec.get('OUT_DATE')) {
          onCellEditFocus2(i, 'OUT_DATE', grid);
          return;
        }

        if (!rec.get('WAREHOUSE_NAME')) {
          onCellEditFocus2(i, 'WAREHOUSE_NAME', grid);
          return;
        }

        if (!rec.get('USE_NAME')) {
          onCellEditFocus2(i, 'USE_NAME', grid);
          return;
        }
      }
    }

    if (!isThere) {
      Ext.Msg.alert('알림', '출고의뢰 대상을 선택하세요.');
      return;
    }

    return true;
  },

  onReg_OutDetail: function (mainKey, form) {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('SELECT')) {
        rec.set('FACTORY_CODE', mainKey.split('/')[0]);
        rec.set('OUTPUT_REQ_NO', mainKey.split('/')[1]);
        var dateVal1 = record.get('OUT_DATE'); //날짜기 (-)처리되는 오류 처리
        if (!Ext.isEmpty(dateVal1)) {
          date = new Date(dateVal1);
          dateVal1 = Ext.Date.format(date, 'Ymd');
          record.set('OUT_DATE', dateVal1);
        }
        rec.set('MAT_SEQ', 0);
        rec.set('OPMAN_CODE', gUserId);
        rec.set('IUD', 'IU');
      }
    }

    store.sync({
      success: function () {
        me.onView();
      },
      callback: function () {},
    });
  },

  onEdit: function (editor, context, eOpts) {
    var me = this;

    // context.record.set('SELECT', true);

    switch (context.field) {
      case 'OUT_DATE': {
        var grid = me.getView().down('#grid_BOM');
        var rowIndex = grid.getStore().indexOf(context.record);

        //첫번째 레코드의 작업일이 입력되었을 경우 나머지 일자 일괄 수정
        if (rowIndex == 0) {
          var store = grid.getStore();
          var record;

          for (var i = 1; i < store.getCount(); i++) {
            record = store.getAt(i);
            record.set('OUT_DATE', context.record.get('OUT_DATE'));
            // record.set('ORDER_QTY', record.get('TOTAL_NEED_QTY'))
          }
        }
        break;
      }
    }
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

  onDateSelect: function (dp, date) {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = me.getViewModel().getStore('gridStore_BOM');

    if (store.getCount() == 0) {
      return;
    }

    store.each(function (record, index) {
      record.set('OUT_DATE', date);
    });
  },

  onCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;
    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    if (checked) {
      record.set('ORDER_QTY', record.get('MAT_REQ_QTY'));
    } else {
      record.set('ORDER_QTY', 0);
    }
  },
  onHeaderCheckChange: function (column, checked, e, eOpts) {
    var me = this;

    var grid = column.up('grid');
    var store = grid.getStore();
    store.each(function (record, index) {
      if (checked) {
        record.set('ORDER_QTY', record.get('MAT_REQ_QTY'));
      } else {
        record.set('ORDER_QTY', 0);
      }
    });
  },

  onOpenWindow: function (c) {
    var me = this;

    switch (c.name) {
      case 'WAREHOUSE_NAME': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.AddWareHouse');
          win.getController().pCtrl = me;
          win.getController().pLocation = c.up('grid');
          win.getController().pSingleFlag = true;
          win.getController().pTypeFlag = '1,2,3'; // TYPE_FLAG(1:판매창고 2:생산창고 3:자재창고 4:협력업체)
          win.getController().pNotUseFlag = '0'; // 불용재고
        }
        win.show();
      }
      case 'USE_NAME': {
        var win;
        if (!win) {
          win = Ext.create({ xtype: 'FrmSY108_Window' });
          win.fireEvent('setView', me, '426', c);
        }
        win.show();
      }
    }

    switch (c.itemId) {
      case 'txtUseName': {
        //텍스트필드
        var win;

        if (!win) {
          win = Ext.create({ xtype: 'FrmSY108_Window' });
          win.fireEvent('setView', me, '426', c);
        }
        win.show();
        break;
      }
    }
  },

  onSetValue: function (ct, rec, Code, Location) {
    var me = this;
    switch (Location.dataIndex) {
      case 'USE_NAME':
        var sm = me
          .getView()
          .down('#grid_BOM')
          .getSelectionModel()
          .getSelection()[0];
        sm.set('USE_CODE', rec.get('CODE_ID2'));
        sm.set('USE_NAME', rec.get('CODE_NAME_FULL'));
        break;
    }
    switch (Location.itemId) {
      case 'txtUseName':
        me.getView().down('#txtUseName').setValue(rec.get('CODE_NAME_FULL'));
        me.getView().down('#txtUseCode').setValue(rec.get('CODE_ID2'));

        break;
    }
    ct.getView().close();
  },
  onSetSingleWareHouse: function (pGrid, pRecord) {
    var me = this;

    const record = pGrid.getSelection()[0];
    record.set('WAREHOUSE_CODE', pRecord.get('WAREHOUSE_CODE'));
    record.set('WAREHOUSE_NAME', pRecord.get('WAREHOUSE_NAME'));
  },
});
