/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > BOM 자재출고의뢰
 * 파  일  명 : WPR305Controller
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : BOM 자재출고의뢰 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR300.WPR305Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR305',

  rSelect: 0,
  rRecord: false,
  rSelectKey: false,
  isThere: true,
  rNowQty: 0,

  init: function () {
    this.control({
      WPR305_VW: {},
      'WPR305_VW #grid_Order': {
        select: this.onSelect,
		cellclick: 'onCellClick_CNT',
      },
      'WPR305_VW #grid_BOM': {
        edit: this.onEdit,
      },
      'WPR305_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WPR305_VW fieldset textfield': {
        specialkey: this.onKeyPress,
      },
      'WPR305_VW button': {
        click: this.onBtn_Click,
      },
      'WPR305_VW #tf_Search': {
        change: this.onChange,
      },
      'WPR305_VW #grid_BOM checkcolumn': {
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
	
	me.getView().down('#txtMatOutQty').setValue(record.get('PRODPLAN_QTY'));
    me.onView_BOM();
    me.onView_REQ();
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
        ITEM_CODE: me.rRecord.get('ITEM_CODE'),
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

	var SelectCount = 0;
	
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
			SelectCount = 1;
          }
        }
		if(SelectCount == 0){
			showToast('알림', '출고의뢰를 선택하세요!');
		}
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
			SelectCount = 1;
          }
        }
		if(SelectCount == 0){
			showToast('알림', '출고의뢰를 선택하세요!');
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
			SelectCount = 1;
          }
        }
		
		if(SelectCount == 0){
			showToast('알림', '출고의뢰를 선택하세요!');
		}
        break;
      }
	  case 'btn_Apply_MatOutQty': {
	          var grid = me.getView().down('#grid_BOM');
          var store = grid.getStore();
		
		  if(me.getView().down('#txtMatOutQty').getValue() == ''){			
			Ext.Msg.alert(
			              replaceLocale('알림'),
			              replaceLocale('출고외뢰량을 입력하세요.')
			            );
			return ;
		  }
		  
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
                rec.set('ORDER_QTY', me.getView().down('#txtMatOutQty').getValue() * rec.get('NEED_QUNTINITY'));
				SelectCount = 1 ;
            }
          }
		  
		  if(SelectCount == 0){
	  			showToast('알림', '출고의뢰를 선택하세요!');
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

  // onSet_Material: function (grid, pStore) {
  onSetMultiMaterial: function (grid, pStore) {
    var me = this;
    var store = me.getView().down('#grid_REG').getStore();
    var MaterialNames = '';
    var NowDate = Ext.util.Format.date(getServerDateSync(), 'Ymd');
    //		var cboStore =  me.getView().down('#cbo_WareHouse').getStore();
    //		var Rec_Warehouse_01 = cboStore.findRecord('WAREHOUSE_CODE', me.getView().down('#cbo_WareHouse').getValue());

    var records = [];

    pStore.each(function (record, index) {
      //내려받으려는 제품이 현재 추가되어있는 제품인지를 확인함
      var cnt = 0;
      var findRecord = store.findRecord(
        'MATERIAL_CODE',
        record.get('MATERIAL_CODE')
      );
      console.log(record);
      //같은제품이 존재하지 않는 경우에만 레코드 add
      if (!findRecord) {
        Ext.Ajax.request({
          url: Ext.manifest.api_url + '/com/CS/WCS500/jvWCS503_04_GET_NOW_QTY',
          params: {
            SEARCH_ITEM_NAME: record.get('MATERIAL_CODE'),
            //						OUT_WAREHOUSE_CODE: me.getView().down('#cbo_WareHouse').getValue()
            OUT_WAREHOUSE_CODE: '002',
          },
          async: false,
          success: function (response) {
            var obj = JSON.parse(response.responseText);

            if (obj.length > 0) {
              me.rNowQty = Number(obj[0].STOCK_QTY);
            } else {
              me.rNowQty = 0;
            }

            record.set('FACTORY_CODE', gFactoryCode);
            record.set('MAT_SEQ', 0);
            record.set(
              'OUT_DATE',
              Ext.util.Format.date(getServerDateSync(), 'Y-m-d')
            );
            record.set('DELETE_FLAG', 0);
            record.set('PURCHASE_QTY', 0);
            record.set('ORDER_QTY', 0);
            //						record.set('USE_CODE', '003');
            //						record.set('USE_NAME', 'C/S');
            record.set('USE_CODE', '001');
            record.set('USE_NAME', '생산');
            record.set('REFERENCE', '');
            record.set('SAVE_TIME_STOCK_QTY', me.rNowQty);
            record.set('OUT_GBN', '003');
            //						record.set('WAREHOUSE_CODE', me.getView().down('#cbo_WareHouse').getValue());
            //						record.set('WAREHOUSE_NAME', me.getView().down('#cbo_WareHouse').getDisplayValue());
            record.set('WAREHOUSE_CODE', '002');
            record.set('WAREHOUSE_NAME', '생산창고');
            //						record.set('WL_CODE', '');
            //						record.set('WL_NAME', '');

            records.push(record.copy(null));
          },
          failure: function () {
            Ext.Msg.alert(
              '알림',
              '선택한 C/S창고의 재고량을 가져오는중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
            );
          },
        });
      }
    });
    store.add(records);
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

  onReg: function () {
    var me = this;

    var tabpanel = me.getView().down('#tabpanel_Main');

    if (tabpanel.getActiveTab().getItemId() == 'form_Main') {
      me.onReg_01();
    } else if (tabpanel.getActiveTab().getItemId() == 'form_Main02') {
      me.onReg_02();
    }

    /*        var store2 = me.getViewModel().getSotre('gridStore_REG');
        store2.clearData();*/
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
      url: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR305_01_IUD',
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

  /*-------------------------------------------------------------------------
   * 이벤트명 : onRegCheck()
   * 내용설명 : 저장시 유효성 검사
   *-------------------------------------------------------------------------*/
  onRegCheck: function (grid) {
    //유효성 검사
    var me = this;
    var chkCnt = 0;

    var grid = me.getView().down('#grid_REG');
    var store = grid.getStore();
    //		var Now_Date = Ext.util.Format.date(new Date(), 'Ymd');

    var nowDate = getServerDateSync();
    nowDate.setDate(nowDate.getDate() - 14);

    var Now_Date = Ext.util.Format.date(nowDate, 'Ymd');

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      var Output_Req_Date = Ext.util.Format.date(record.get('OUT_DATE'), 'Ymd');

      //======================================================================
      //수정일 : 2020-08-13
      //수정자 : 유은조
      //수정내용 : 클라이언트 요구에 의해 불출요청일 제현재일로 2주전 까지로만 세팅
      //----------------------------------------------------------------------
      if (me.getView().down('#tf_MainNo').getValue().trim() == '') {
        //				if(Output_Req_Date.substring(0, 4) < nowDate.getFullYear()){
        //					showToast('알림','출고년도가 해당년도 이전이므로 처리가 불가능 합니다.');
        //					onCellEditFocus2(i, 'OUT_DATE', grid);
        //					isThere = false;
        //					return;
        //				}
        //===========================================================================
        //수정이력
        //1. 2020-10-14 차송혁주임 요청에 의해 주석처리 하여 배포함.
        //===========================================================================
        //				if(Output_Req_Date < Now_Date){
        //					showToast('알림','불출요청일은 현재일로부터 2주전 까지만 선택 가능합니다.');
        //					onCellEditFocus2(i, 'OUT_DATE', grid);
        //					isThere = false;
        //					return;
        //				}
      }
      //======================================================================

      if (record.get('ORDER_QTY') == 0) {
        showToast('알림', '입고 수량이 0입니다.');
        onCellEditFocus2(i, 'ORDER_QTY', grid);
        isThere = false;

        return;
      }

      if (record.get('WAREHOUSE_NAME') == '') {
        showToast('알림', '입고창고를 선택하세요.');
        onCellEditFocus2(i, 'WAREHOUSE_NAME', grid);
        isThere = false;
        return;
      }
      if (record.get('WL_NAME') == '') {
        showToast('알림', 'LOCATION을 선택하세요.');
        onCellEditFocus2(i, 'WL_NAME', grid);
        isThere = false;
        return;
      }
      if (record.get('USE_NAME') == '') {
        showToast('알림', '사용용도를 선택하세요.');
        onCellEditFocus2(i, 'USE_NAME', grid);
        isThere = false;
        return;
      }

      chkCnt++;
    }

    if (chkCnt == 0) {
      isThere = false;
      showToast('알림', '처리할 입고건을 선택하여 주십시요.');
      return;
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg()
   * 내용설명 : 저장
   *-------------------------------------------------------------------------*/
  onReg_02: function (btn) {
    var me = this;
    var form = me.getView().down('#form_Main02').getForm();
    var values = form.getFieldValues();
    var grid = me.getView().down('#grid_REG');

    //유효성검사
    isThere = true;
    me.onRegCheck(grid);

    if (!isThere) {
      return;
    }

    form.submit({
      url: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA501_01_IUD',
      params: {
        FACTORY_CODE: gFactoryCode,
        OUTPUT_REQ_NO: '',
        //				REG_DATE : '20210116', //Ext.util.Format.date( new Date() , 'Ymd'),
        REG_DATE: Ext.util.Format.date(
          me.getView().down('#df_OutDate').getValue(),
          'Ymd'
        ),
        OUT_DATE: Ext.util.Format.date(getServerDateSync(), 'Ymd'),
        ORDER_CHARGE_CODE: gUserId,
        ORDER_DEPT_CODE: gDeptCode,
        CONFIRM_FLAG: '0',
        ETC: '',
        OUTPUT_LINE: '',
        OPMAN_CODE: gUserId,
        CUSTOMER_CODE: '',
        PLANT_CODE: gPlantCode,
        IRU: 'IU',
      },
      waitMsg: '자재출고의뢰 처리중...',
      success: function (fp, res) {
        // console.log(res);
        var obj = JSON.parse(res.response.responseText);
        me.rSelectKey = obj.MAIN_NO;
        me.onReg_outDetail02(me.rSelectKey, form); // 디테일 저장
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          '시스템',
          '자재출고의뢰를 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg_outDetail02()
   * 내용설명 : 상세등록
   *-------------------------------------------------------------------------*/
  onReg_outDetail02: function (mainKey, form) {
    var me = this;

    var grid = me.getView().down('#grid_REG');
    var store = grid.getStore();
    console.log(mainKey);
    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);
      console.log(me.rRecord);
      console.log(rec.get('MATERIAL_CODE'));
      rec.set('FACTORY_CODE', mainKey.split('/')[0]);
      rec.set('OUTPUT_REQ_NO', mainKey.split('/')[1]);
      rec.set('MAT_CODE', rec.get('MATERIAL_CODE'));
      rec.set('OUT_GBN', '003');
      rec.set('OUTPUT_FLAG', '0');
      rec.set('T_ORDER_NO', me.rRecord.get('M_ORDER_NO'));
      rec.set('T_ORDER_HISTNO', me.rRecord.get('M_ORDER_HISTNO'));
      rec.set('T_ORDER_SEQNO', me.rRecord.get('M_ORDER_SEQNO'));
      rec.set('T_ITEM_CODE', me.rRecord.get('ITEM_CODE'));
      rec.set('T_MATERIAL_NAME', me.rRecord.get('MATERIAL_NAME'));
      rec.set('T_MATERIAL_SPEC', me.rRecord.get('MATERIAL_SPEC'));
      rec.set('T_PART_NO', me.rRecord.get('PART_NO'));
      rec.set('T_SERIAL_NO', me.rRecord.get('SERIAL_NO'));
      rec.set('CONFIRM_FLAG', '0');
      rec.set('DRAWING_NO', '');
      rec.set('OPMAN_CODE', gUserId);
      rec.set('IRU', !rec.get('IRU') ? 'IU' : 'D');
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');

        //				me.onView_OutMain(mainKey.split('/')[0], mainKey.split('/')[1], form);
        //				me.onView_OutDetail(mainKey.split('/')[0], mainKey.split('/')[1]);

        me.rSelectKey = false;
      },
      callback: function () {
        store.removeAll();
        store.clearData();
        me.onView();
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
        rec.set('MAT_SEQ', 0);
        rec.set('OPMAN_CODE', gUserId);
        rec.set('IUD', 'IU');
      }
    }

    store.sync({
      success: function () {
        store.reload();
      },
      callback: function () {},
    });
  },

  onEdit: function (editor, context, eOpts) {
    var me = this;

    // context.record.set('SELECT', true);

    console.log(context.field);

    switch (context.field) {
      case 'OUT_DATE': {
        var grid = me.getView().down('#grid_BOM');
        var rowIndex = grid.getStore().indexOf(context.record);

        // }
        break;
      }
      case 'WAREHOUSE_NAME': {
        var grid = me.getView().down('#grid_BOM');
        var rowIndex = grid.getStore().indexOf(context.record);

        //첫번째 레코드의 작업일이 입력되었을 경우 나머지 일자 일괄 수정
        // if (rowIndex == 0) {
        var store = grid.getStore();
        var record;

        for (var i = rowIndex; i < store.getCount(); i++) {
          record = store.getAt(i);
          if (record.get('SELECT') == true) {
            record.set('WAREHOUSE_CODE', context.record.get('WAREHOUSE_CODE'));
            record.set('WAREHOUSE_NAME', context.record.get('WAREHOUSE_NAME'));
          }
        }
        // }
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
      record.set('ORDER_QTY', record.get('TOTAL_NEED_QTY'));
    } else {
      record.set('ORDER_QTY', 0);
      record.set('OUT_DATE', '');
    }
  },
  onHeaderCheckChange: function (column, checked, e, eOpts) {
    var me = this;

    var grid = column.up('grid');
    var store = grid.getStore();
    store.each(function (record, index) {
      if (checked) {
        record.set('ORDER_QTY', record.get('TOTAL_NEED_QTY'));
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
      case 'txtUseName':
        me.getView().down('#txtUseName').setValue(rec.get('CODE_NAME_FULL'));
        me.getView().down('#txtUseCode').setValue(rec.get('CODE_ID2'));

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
