/***************************************************************************
 * 프로그램명 : 영업관리>출하관리>출하확정등록[납품계획]
 * 파  일  명 : WSA401_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.01.29
 * 수정이력 
 *    1. 2019.01.29
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 출하확정등록하는 controller 
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA400.WSA401_CT', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA401_CT',

  rSelect: 0,
  rRecord: false,

  init: function () {
    this.control({
      WSA401_VW: {
        // beforeclose: this.onBeforeClose,
        // beforedeactivate: this.onBeforeClose
      },
      'WSA401_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA401_VW button': {
        click: this.onBtnClick,
      },
      'WSA401_VW #grid_Plan': {
        select: this.onSelect,
        cellclick: 'onCellclick_OrderNo',
        //itemdblclick: this.onItemDblClick,
        celldblclick: this.onCelldblClick,
      },
      'WSA401_VW #grid_OutExe2': {
        beforeedit: this.onBeforeEdit,
        edit: this.onEdit,
        headerclick: 'onHeaderClick',
      },
      'WSA401_VW fieldset textfield': {
        specialkey: this.onKeyPress,
      },
    });

    /*		onSetCommonCombo(this, 'storeCombo_02', '509'); // 배송방법
				onSetCommonCombo(this, 'storeCombo_OrderGbn', '504'); // 수주구분
				onSetCommonCombo(this, 'storeCombo_Plant', '132'); // 사업장
				onSetCommonCombo(this, 'cboStore_SHIP_UNIT', '106') // 출하단위
				onSetCommonCombo(this, 'storeCombo_03', '134'); // 생산팀
				
				this.onSet_Plant();*/
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 수주일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 납기일 적용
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
      case 'Btn_Print': {
        me.onBtn_Print(btn); // 출하증 출력
        break;
      }
      case 'btn_MoveOutPlan': {
        me.onBtn_MoveOutPlan(btn); // 출하계획대상 적용용
        break;
      }
      case 'btn_onViewOfDate': {
        me.onBtn_onViewOfDate(btn);
        break;
      }
      case 'btn_applyShipPlanDate': {
        me.onBtn_applyShipPlanInfo(btn, '1');
        break;
      }
      case 'btn_applyShipGbn': {
        me.onBtn_applyShipPlanInfo(btn, '2');
        break;
      }

      case 'btn_ShipRegDate': {
        me.onSetShipRegDate(btn); // 납기일 일괄적용
        break;
      }
      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 옵션 초기화
        break;
      }
    }
  },

  onReset_OptionAllField: function (btn) {
    var me = this;

    const toolbar = btn.up('toolbar');
    const menus = [];

    toolbar.query('button').forEach(function (button) {
      if (button.menu) {
        // 1. 날짜 메뉴라면 gubun을 '00'으로 세팅하고 onSet_BtnText 호출
        if (button.dfLink) {
          me.onSet_BtnText(
            button,
            replaceLocale(button.text.split(' ')[0]),
            button.menu.items.items[0],
            true,
          );
        } else {
          menus.push(button.menu);
        }
      }
    });

    menus.forEach(function (menu) {
      menu.items.each(function (item) {
        if (item.isFormField) {
          item.setValue(item.originalValue);
        }
      });
    });

    toolbar.query('button').forEach(function (button) {
      if (button.ytype) {
        const curText = button.getText();
        button.setText(replaceLocale(curText.replace('설정됨', '')));
      }
    });

    me.onView();
  },

  onSet_Plant: function () {
    var me = this;

    me.getView().down('#cboPlant').setValue(gPlantCode);
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onView: function () {
    var me = this;
    var grid = me.getView().down('#grid_Plan');
    var store = me.getViewModel().getStore('store_01');

    // 하단그리드 초기화 작업
    me.onInt_OutExe2();

    store.load({
      params: {
        FACTORY: gFactoryCode,
        ORDER_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        ORDER_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        DELIVERY_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd',
            )
          : '',
        DELIVERY_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd',
            )
          : '',
        ORDER_NO: me.getView().down('#serchOrderNo').getValue()
          ? me.getView().down('#serchOrderNo').getValue()
          : '',
        SEARCH_CUST_NAME: me.getView().down('#serchCustName').getValue()
          ? me.getView().down('#serchCustName').getValue()
          : '',
        ITEM_CODE: me.getView().down('#SearchItem').getValue()
          ? me.getView().down('#SearchItem').getValue()
          : '',
        SEARCH_ITEM_NAME: me.getView().down('#SearchMaterialName').getValue()
          ? me.getView().down('#SearchMaterialName').getValue()
          : '',
        MATERIAL_SPEC: me.getView().down('#SearchMaterialSpec').getValue()
          ? me.getView().down('#SearchMaterialSpec').getValue()
          : '',
        SALES_CHAGE: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue()
          : '',
        CUST_ORDER_NO: me.getView().down('#serchCustOrderNo').getValue()
          ? me.getView().down('#serchCustOrderNo').getValue()
          : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        ORDER_GUBUN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '',
        // DELIVERY_WAY: me.getView().down('#DELIVERY_WAY').getValue() ? me.getView().down('#DELIVERY_WAY').getValue() : '',
        // PROD_DEPT: me.getView().down('#PROD_DEPT').getValue() ? me.getView().down('#PROD_DEPT').getValue() : '',
        DEPT_NAME: me.getView().down('#serchSaleDeptName').getValue()
          ? me.getView().down('#serchSaleDeptName').getValue()
          : '',
        SEARCH_NAME: me.getView().down('#tf_Search').getValue()
          ? me.getView().down('#tf_Search').getValue()
          : '',
        // AddOrder: 0,
        // SearchDateAll: 0,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.getView().getEl().unmask();
            return;
          }

          var record = store.findRecord(
            'ORDER_KEY',
            me.rRecord ? me.rRecord.get('ORDER_KEY') : '',
          );
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getView().refresh();
          grid.getSelectionModel().select(me.rSelect);

          me.getView().getEl().unmask();

          me.getView().down('#ORDER_AMOUNT_TOTAL').setValue(0);
          me.getView().down('#ORDER_TAX_AMOUNT_TOTAL').setValue(0);
          me.getView().down('#TOTAL_ORDER_AMOUNT').setValue(0);
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    var grid = me.getView().down('#grid_OutExe2');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    // 그리드 유효성 검사
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      // if (!record.get('SHIP_GBN')) {
      //     // 배송방법이 빈값인 경우
      //     onCellEditFocusAlert(i, 'SHIP_GBN', grid);
      //     return;
      // }

      if (!record.get('SHIPPLAN_DATE')) {
        // 배송일이 빈값인 경우
        onCellEditFocusAlert(i, 'SHIPPLAN_DATE', grid);
        return;
      }

      if (!record.get('SHIP_REQ_DATE')) {
        // 출고요청일이 빈값인 경우
        onCellEditFocusAlert(i, 'SHIP_REQ_DATE', grid);
        return;
      }

      if (!record.get('SHIP_UNIT_QTY')) {
        // 출하계획량이 빈값인 경우
        onCellEditFocusAlert(i, 'SHIP_UNIT_QTY', grid);
        return;
      }

      // SHIP_UNIT_QTY가 변경되었을 때만 체크
      if (record.isModified('SHIP_UNIT_QTY')) {
        var originalQty = record.modified.SHIP_UNIT_QTY || 0; // 수정 전 출하계획량
        var newQty = record.get('SHIP_UNIT_QTY'); // 수정 후 출하계획량
        var orderQty = record.get('ORDER_UNIT_QTY'); // 수주량
        var prevShipQty = record.get('KI_SHIP_UNIT_QTY'); // 기출하계획량

        // 등록 가능한 최대 수량 = 수주량 - (기출하계획량 - 수정 전 값)
        var maxAvailableQty = orderQty - (prevShipQty - originalQty);

        if (maxAvailableQty < newQty) {
          Ext.Msg.alert(
            '알림',
            '출하계획량이 등록할 수 있는 최대 수량(' +
              maxAvailableQty +
              ')보다 큽니다.',
          );
          return;
        }
      }
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_02_IUD',
            params: {
              data: Ext.encode(me.onItemsTSA407()),
            },
            success: function (response) {
              // me.getView().getEl().unmask();
              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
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
              me.onView(); //
              me.onInt_OutExe2(); // 출하계획 GRID RESET 됨
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onItemsTSA407: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStore_OutExe2'); // 하단 출하계획 그리드
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      //if (record.dirty) {//SHIPPLAN_DATE
      record.set(
        'SHIPPLAN_DATE2',
        Ext.util.Format.date(record.get('SHIPPLAN_DATE'), 'Ymd'),
      );
      record.set(
        'SHIP_REQ_DATE2',
        Ext.util.Format.date(record.get('SHIP_REQ_DATE'), 'Ymd'),
      );
      record.set('OPMAN_CODE', gUserId);
      record.set('FACTORY_CODE', gFactoryCode);
      record.set('IRU', 'IU');
      items.push(record.data);
      //}
    }

    return items;
  },

  // 출하계획 grid 조회
  onViewOutExe2: function () {
    var me = this;
    var grid = me.getView().down('grid_OutExe2'); // 출하계획 grid
    const store = grid.getStore();

    store.load({
      params: {
        FACTORY: gFactoryCode,
        SHIPPLAN_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        ORDER_GUBUN: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        PLANT_CODE: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd',
            )
          : '',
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

  onDelete: function () {
    var me = this;

    var grid = me.getView().down('#grid_OutExe2');
    var store = grid.getStore();

    var isThere = false;
    var sCnt = 0;
    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('DELETE')) {
        isThere = true;

        if (rec.get('SHIPPLAN_SEQ')) {
          sCnt += 1;
        } else {
          rec.set('DELETE', false);
        }
      }
    }

    if (!isThere) {
      Ext.Msg.alert('알림', '삭제 대상을 선택하세요.');
      return;
    } else if (isThere && sCnt == 0) {
      Ext.Msg.alert('알림', '저장된 내역만 삭제할 수 있습니다.');
      return;
    }

    // if (!me.rSelectKey) {
    // 	var records = [];
    // 	for (var i=0; i<store.getCount(); i++) {
    // 		var rec = store.getAt(i);

    // 		if (rec.get('DELETE')) {
    // 			rec.set('OPMAN_CODE', gUserId);
    // 			rec.set('IUD', 'D');

    // 			records.push(rec);
    // 		}
    // 	}

    // 	store.remove(records);
    // 	return;
    // }

    Ext.MessageBox.show({
      title: '알림',
      msg: '선택한 ' + sCnt + '건의 출하내역을 삭제할까요?',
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
              rec.set('IRU', 'D');
            }
          }

          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_02_IUD',
            params: {
              data: Ext.encode(me.onItemsTSA407_D()),
            },
            success: function (response) {
              // me.getView().getEl().unmask();

              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }

              showToast(TITLE_INFO, MESSAGE_DELETE);
              me.onView();
              me.onInt_OutExe2();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });

          me.getView().getEl().unmask();

          // store.sync({
          //     success: function () {
          //         showToast('알림', '삭제 하였습니다.');

          //         me.onView();
          //         me.onInt_OutExe2();
          //     },
          //     callback: function () {},
          // });
        }
      },
    });
  },

  onItemsTSA407_D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStore_OutExe2');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('DELETE')) {
        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');
        record.set(
          'SHIPPLAN_DATE2',
          Ext.util.Format.date(record.get('SHIPPLAN_DATE'), 'Ymd'),
        );
        record.set(
          'SHIP_REQ_DATE2',
          Ext.util.Format.date(record.get('SHIP_REQ_DATE'), 'Ymd'),
        );
        record.set('M_ORDER_SEQNO', record.get('ORDER_SEQNO'));
        record.set('M_ORDER_HISTNO', record.get('ORDER_HISTNO'));
        items.push(record.data);
      }
    }
    console.log(items);
    return items;
  },

  onSetCombo_SHIP_GBN: function () {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_02');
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

  onRenderer_cboStore_SHIP_GBN: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_02');

    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
      return;
    }
    return '';
  },

  onRenderer_cboStore_SHIP_UNIT: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_SHIP_UNIT');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  // 선택사항 > 영업담당 win
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == 'tfSaleManName') {
      // 선택사항 > 영업담당
      const win = Ext.create('iPlusERP.view.common.window.AddUsers');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle('영업 담당 추가');
    }
  },
  // 선택사항 > 영업담당 win(2)
  onSetSingleUser: function (field, record) {
    var me = this;
    var btn = me.getView().down('#btn_OptionApply');

    me.getView()
      .down('#tfSaleManName')
      .setValue(record.get('BASE_NAME').trim());
    me.getView()
      .down('#tfSaleManCode')
      .setValue(record.get('EMPLOYEE_NO').trim());

    me.onView_OptionField(btn);
  },

  // Order현황 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (
      me.rSelectRecord.get('CNT') == '설정됨' ||
      me.rSelectRecord.get('DIVIDED') == '1'
    ) {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rSelectRecord;
      win.getController().rRegFlag = false;
      win.show();
    }
  },

  onOpenWindow_Grid: function (field) {
    var me = this;

    switch (field.dataIndex) {
      case 'SHIP_VEHICLE':
      case 'SHIP_VEHICLE_DRIVER': {
        me.onOpen_WSA401_WIN01(field);
        break;
      }
      case 'PARCEL_COMPANY': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
          win.getController().pCtrl = me;
          win.getController().pLocation = field;
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
          win.getController().onView();
        }
        win.show();
        break;
      }
    }
  },

  onOpen_WSA401_WIN01: function (field) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = '1';
      win.getController().pParam1 = field.fieldGubun;
      win.getController().pParam2 = '';
      win
        .down('grid')
        .setTitle(
          field.initialConfig.column.text.replace(
            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
            '',
          ) +
            ' 선택 <span style="font-size:12px;">(공통코드:' +
            field.fieldGubun +
            ')',
        );
    }
    win.show();
    //win.down('#tf_Search').setValue(field.getValue());
    win.getController().onView();
  },

  onSet_GubunText: function (field, pRecord) {
    var me = this;

    var grid = field.up('grid');
    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set(field.dataIndex + '_CODE', pRecord.get('CODE_ID2'));
    sm.set(field.dataIndex, pRecord.get('CODE_NAME'));
  },

  onSet_CUSTOMER: function (location, record) {
    var me = this;

    var grid = location.up('grid');

    var sm = grid.getSelectionModel().getSelection()[0];
    if (sm) {
      sm.set('PARCEL_COMPANY_CODE', record.get('CUSTOMER_CODE').trim());
      sm.set('PARCEL_COMPANY', record.get('CUSTOMER_NAME').trim());
    }
  },

  onCelldblClick: function (
    cell,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts,
  ) {
    var me = this;

    var dataIndex = cell.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'ORDER_NO') {
      var tabPanel = Ext.getCmp('GroupWare');

      if (!tabPanel) {
        // 그럴일은 없지만 contentPanel에 없을 경우 에러방지를 위해
        return;
      }

      var nViewExist = false,
        xType = 'WSA311_VW',
        tTitle = '수주등록';

      // 이전에 띄운 화면이면 이전화면 활성화
      tabPanel.items.each(function (c) {
        if (c.id == xType) {
          Ext.suspendLayouts(false);
          tabPanel.setActiveTab(c.id);
          nViewExist = true;
          Ext.resumeLayouts(true);
        }
      });

      if (nViewExist == true) {
        // 이전에 실행view이면 빠져나감
        document.title = document.title.split(' - ')[0] + ' - ' + tTitle;
        tabPanel
          .getActiveTab()
          .down('#serchOrderNo')
          .setValue(record.get('ORDER_NO'));
        tabPanel.getActiveTab().getController().onView();
        return;
      }

      xType = Ext.create({
        title: tTitle,
        xtype: xType,
        id: xType,
      });

      Ext.suspendLayouts(false);
      tabPanel.add(xType).show(); // 호출한 view를 tabPanel에 추가
      tabPanel.setActiveTab(xType); // 추가된 panel의 활성화처리 ==> 하지않으면 tab만 추가되고 이전 tab 앞으로 나오지 않음
      Ext.resumeLayouts(true);
      document.title = document.title.split(' - ')[0] + ' - ' + tTitle; // 브라우져 상단에 프로그램명을 보여줌

      xType.down('#serchOrderNo').setValue(record.get('ORDER_NO'));
      tabPanel.getActiveTab().getController().onView();
    } else {
      return;
    }
  },

  onBeforeEdit: function (editor, context, eOpts) {
    // 그리드에서 출하등록(거래명세서)이 존재하면 그 row 수정 비활성화
    var me = this;

    var flag01 = context.record.get('TAX_FLAG');
    if (flag01 == '1') {
      return false;
    }
  },

  onEdit: function (editor, context) {
    var me = this;

    if (context.field == 'SHIP_UNIT_QTY') {
      me.onCal();
    }
  },

  // 납기일 일괄적용
  onSetShipRegDate: function (btn) {
    var me = this;

    var store = me.getViewModel().getStore('gridStore_OutExe2');

    if (store.getCount() == 0) {
      showToast(
        replaceLocale(TITLE_INFO),
        replaceLocale('일괄 적용할 데이터가 없습니다.'),
      );
      return;
    }

    // if (!me.getView().down('#cbpShipGbn').getValue() || me.getView().down('#cbpShipGbn').getValue() == null) {
    //     showToast(replaceLocale(TITLE_INFO), replaceLocale('일괄적용할 배송방법 데이터를 확인해주세요.'));
    //     return;
    // }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      rec.set('SHIP_REQ_DATE', me.getView().down('#dfShipReqDate').getValue());
      rec.set('SHIP_GBN', me.getView().down('#cbpShipGbn').getValue());
    }

    showToast(
      replaceLocale(TITLE_INFO),
      replaceLocale('출고요청일을 일괄 적용했습니다.'),
    );
    return;
  },

  // 검색필드 생산일자 화살표 시작
  onArrowLeft: function (btn) {
    var me = this;

    me.onSet_WorkDT_DATE(btn, 'l');
  },

  onArrowRight: function (btn) {
    var me = this;

    me.onSet_WorkDT_DATE(btn, 'r');
  },

  onSet_WorkDT_DATE: function (btn, inr) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_ArrowLeft':
      case 'btn_ArrowRight': {
        var WORKDT_DATE = me.getView().down('#DeliveryDate').getValue();

        if (inr == 'l') {
          WORKDT_DATE.setDate(WORKDT_DATE.getDate() - 1);
        } else if (inr == 'r') {
          WORKDT_DATE.setDate(WORKDT_DATE.getDate() + 1);
        }
        me.getView().down('#DeliveryDate').setValue(WORKDT_DATE);
        me.onView();
        break;
      }
    }
  },
  // 검색필드 생산일자 화살표 끝

  onPrint: function (btn) {
    var me = this;

    var url = Ext.manifest.reportUrl + 'SA/WSA400/WSA401_02_REPORT.jsp?';

    // if (me.getView().down('#Approval').getValue()) {
    // 	url = reportUrl + 'SA/WSA400/WSA401_02_REPORT.jsp?';

    // 	var w = window.open("", 'viewer');

    // 	var D_Date = Ext.util.Format.date(me.getView().down('#DeliveryDate').getValue(), 'Ymd');

    // 	var DELIVERY_WAY = (me.getView().down('#DELIVERY_WAY').getValue() ? me.getView().down('#DELIVERY_WAY').getValue() : '');
    // 	var AddOrder = 0;
    // 	var PROD_DEPT = (me.getView().down('#PROD_DEPT').getValue() ? me.getView().down('#PROD_DEPT').getValue() : '');
    // 	var SearchOrdCus = (me.getView().down('#SearchOrdCus').getValue() ? me.getView().down('#SearchOrdCus').getValue() : '');
    // 	var SearchItem = (me.getView().down('#SearchItem').getValue() ? me.getView().down('#SearchItem').getValue() : '');
    // 	var SearchDelCus = (me.getView().down('#SearchDelCus').getValue() ? me.getView().down('#SearchDelCus').getValue() : '');

    // } else {
    // 	url = reportUrl + 'SA/WSA400/WSA401_01_REPORT.jsp?';

    // 	var D_Date = Ext.util.Format.date(me.getView().down('#DeliveryDate').getValue(), 'Ymd');

    // 	var DELIVERY_WAY = (me.getView().down('#DELIVERY_WAY').getValue() ? me.getView().down('#DELIVERY_WAY').getValue() : '');
    // 	var AddOrder = (me.getView().down('#AddOrder').getValue() ? 1 : 0);
    // 	var PROD_DEPT = (me.getView().down('#PROD_DEPT').getValue() ? me.getView().down('#PROD_DEPT').getValue() : '');
    // 	var SearchOrdCus = (me.getView().down('#SearchOrdCus').getValue() ? me.getView().down('#SearchOrdCus').getValue() : '');
    // 	var SearchItem = (me.getView().down('#SearchItem').getValue() ? me.getView().down('#SearchItem').getValue() : '');
    // 	var SearchDelCus = (me.getView().down('#SearchDelCus').getValue() ? me.getView().down('#SearchDelCus').getValue() : '');

    //     var form = document.getElementById('printForm_WSA401_01');
    //     form.action = url;
    //     form.target = "viewer";
    //     form.method = "post";
    //     form.FACTORY_CODE.value = gFactoryCode;
    //     form.DELIVERY_DATE.value = D_Date;
    //     form.DELIVERY_WAY.value = DELIVERY_WAY;
    //     form.AddOrder.value = AddOrder;
    //     form.PROD_DEPT.value = PROD_DEPT;
    //     form.SearchOrdCus.value = SearchOrdCus;
    //     form.SearchItem.value = SearchItem;
    //     form.SearchDelCus.value = SearchDelCus;
    //     form.OPMAN_CODE.value = gUserId;
    //     form.submit();
    // }

    var w = window.open('', 'viewer');

    var form = document.getElementById('printForm_WSA401_01');
    form.action = url;
    form.target = 'viewer';
    form.method = 'post';
    form.FACTORY_CODE.value = gFactoryCode;
    form.DELIVERY_DATE_FROM.value = me
      .getView()
      .down('#df_Search02_ToDate')
      .getValue()
      ? Ext.util.Format.date(
          me.getView().down('#df_Search02_ToDate').getValue(),
          'Ymd',
        )
      : '';
    form.DELIVERY_DATE_TO.value = me
      .getView()
      .down('#df_Search02_FromDate')
      .getValue()
      ? Ext.util.Format.date(
          me.getView().down('#df_Search02_FromDate').getValue(),
          'Ymd',
        )
      : '';
    // form.DELIVERY_WAY.value = me.getView().down('#DELIVERY_WAY').getValue() != null ? me.getView().down('#DELIVERY_WAY').getValue() : '';
    form.AddOrder.value = 0;
    form.PROD_DEPT.value = me.getView().down('#PROD_DEPT').getValue()
      ? me.getView().down('#PROD_DEPT').getValue()
      : '';
    form.serchCustName.value = me.getView().down('#serchCustName').getValue();
    form.SearchItem.value = me.getView().down('#SearchItem').getValue();
    form.SearchDelCus.value = '';
    form.OPMAN_CODE.value = gUserId;
    form.submit();
  },

  onRenderer_Edit: function (editor, context, eOpts) {
    var me = this;

    var record = context.record;
    var newValue = context.value;

    var unit = record.get('SHIP_UNIT'); // 출하단위
    var unitqty = record.get('SHIP_UNIT_QTY'); // 출하량(기준단위)
    var Unit_weight = record.get('UNIT_WEIGHT'); // 단위중량
    var PackingEa = context.record.get('PACKING_EA'); //박스캔 제품포장시 제품수량 /EA
    var PackingWeight = context.record.get('PACKING_WEIGHT'); //박스캔 제품포장시 제품중량 /KG

    var Order_Box = record.get('SHIP_QTY_CANBOX'); // 출하량(박스/캔)
    var Palet_EA = record.get('PALLETE_IN_QTY'); // 파렛트당수량
    var Palet_na_EA = record.get('PALLETE_IN_REST_QTY'); // 파레트당 잔량수량
    var P = ''; // 파렛트당 잔량수량을 1개로 계산
    var Palet = record.get('PALLETE_QTY'); // 파렛트수량

    switch (context.field) {
      case 'SHIP_UNIT_QTY': {
        // 출하량(기준단위) 입력시
        if (unitqty != 0) {
          if (unit == '001') {
            // 출하단위 EA일때
            if (PackingEa > 0) {
              record.set('SHIP_QTY_CANBOX', Math.ceil(unitqty / PackingEa));
            } else {
              record.set('SHIP_QTY_CANBOX', 0);
            }

            if (Palet_EA > 0) {
              record.set(
                'PALLETE_IN_REST_QTY',
                Math.ceil((unitqty / PackingEa) % Palet_EA),
              );
              if (Math.ceil((unitqty / PackingEa) % Palet_EA) > 0) {
                record.set(
                  'PALLETE_QTY',
                  Math.floor(unitqty / PackingEa / Palet_EA + 1),
                );
              } else if (Math.ceil((unitqty / PackingEa) % Palet_EA) == 0) {
                record.set(
                  'PALLETE_QTY',
                  Math.floor(unitqty / PackingEa / Palet_EA),
                );
              } else {
                record.set('PALLETE_QTY', 0);
              }
            } else {
              record.set('PALLETE_IN_REST_QTY', 0);
              record.set('PALLETE_QTY', 0);
            }
          } else if (unit == '003') {
            // 출하단위 KG일때
            if (Unit_weight > 0 && PackingEa > 0) {
              record.set(
                'SHIP_QTY_CANBOX',
                Math.ceil(unitqty / Unit_weight / PackingEa),
              );
            } else {
              record.set('SHIP_QTY_CANBOX', 0);
            }

            if (Palet_EA > 0) {
              record.set(
                'PALLETE_IN_REST_QTY',
                Math.ceil((unitqty / Unit_weight / PackingEa) % Palet_EA),
              );
              if (
                Math.ceil((unitqty / Unit_weight / PackingEa) % Palet_EA) > 0
              ) {
                record.set(
                  'PALLETE_QTY',
                  Math.floor(unitqty / Unit_weight / PackingEa / Palet_EA + 1),
                );
              } else if (Math.ceil((unitqty / PackingEa) % Palet_EA) == 0) {
                record.set(
                  'PALLETE_QTY',
                  Math.floor(unitqty / Unit_weight / PackingEa / Palet_EA),
                );
              } else {
                record.set('PALLETE_QTY', 0);
              }
            } else {
              record.set('PALLETE_IN_REST_QTY', 0);
              record.set('PALLETE_QTY', 0);
            }
          }
        } else {
          record.set('SHIP_QTY_CANBOX', 0); // 출하량(박스/캔)에 셋팅
          record.set('PALLETE_IN_REST_QTY', 0); // 파레트당 잔량수량 셋팅
          record.set('PALLETE_QTY', 0); // 파렛트 수량
        }
        break;
      }
      case 'SHIP_QTY_CANBOX': {
        // 출하량(박스/캔)
        if (Order_Box != 0) {
          if (Palet_EA > 0) {
            record.set('PALLETE_IN_REST_QTY', Math.ceil(Order_Box % Palet_EA));
            if (Math.ceil(Order_Box % Palet_EA) > 0) {
              record.set('PALLETE_QTY', Math.floor(Order_Box / Palet_EA + 1));
            } else if (Math.ceil(Order_Box % Palet_EA) == 0) {
              record.set('PALLETE_QTY', Math.floor(Order_Box / Palet_EA));
            } else {
              record.set('PALLETE_QTY', 0);
            }
          } else {
            record.set('PALLETE_IN_REST_QTY', 0);
            record.set('PALLETE_QTY', 0);
          }
        } else {
          record.set('PALLETE_IN_REST_QTY', 0); // 파레트당 잔량수량 셋팅
          record.set('PALLETE_QTY', 0); // 파렛트 수량
        }
        break;
      }
      case 'PALLETE_IN_QTY': {
        if (Order_Box != 0) {
          if (Palet_EA > 0) {
            record.set('PALLETE_IN_REST_QTY', Math.ceil(Order_Box % Palet_EA));
            if (Math.ceil(Order_Box % Palet_EA) > 0) {
              record.set('PALLETE_QTY', Math.floor(Order_Box / Palet_EA + 1));
            } else if (Math.ceil(Order_Box % Palet_EA) == 0) {
              record.set('PALLETE_QTY', Math.floor(Order_Box / Palet_EA));
            } else {
              record.set('PALLETE_QTY', 0);
            }
          } else {
            record.set('PALLETE_IN_REST_QTY', 0);
            record.set('PALLETE_QTY', 0);
          }
        } else {
          record.set('PALLETE_IN_REST_QTY', 0); // 파레트당 잔량수량 셋팅
          record.set('PALLETE_QTY', 0); // 파렛트 수량
        }
        break;
      }
      case 'PALLETE_IN_REST_QTY': {
        if (Palet_na_EA > 0) {
          if (Palet_EA > 0) {
            record.set('PALLETE_QTY', Math.floor(Order_Box / Palet_EA + 1));
          } else {
            record.set('PALLETE_QTY', 0);
          }
        } else if (Palet_na_EA == 0) {
          if (Palet_EA > 0) {
            record.set('PALLETE_QTY', Math.floor(Order_Box / Palet_EA));
          } else {
            record.set('PALLETE_QTY', 0);
          }
        } else {
          record.set('PALLETE_QTY', 0);
        }
        break;
      }
    }

    if (record.dirty) {
      record.set('SELECT_CHECK', true);
    }
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '출하확정등록[납품계획] 리스트',
        fileName: '출하확정등록[납품계획] 리스트.xlsx',
        includeSummary: true,
      });
    }
  },

  onBeforeClose: function () {
    var me = this;

    var isThere = false;

    if (me.onCheckGrid('#grid_01')) {
      isThere = true;
    }

    if (isThere) {
      Ext.MessageBox.show({
        title: '알림',
        msg: '변경된 내역이 있습니다. <br>저장하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        buttonText: {
          yes: '예',
          no: '아니요',
          cancel: '취소',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            me.onReg();
          } else if (btn == 'no') {
            me.onStore_commitChanges('#grid_01');
            me.getView().up('tabpanel').getTabBar().closeTab(me.getView().tab); // 상위 탭패널을 찾아서 닫아줌
          }
        },
      });
      return false;
    }
  },

  onCheckGrid: function (gridName) {
    var me = this;

    var isThere = false;

    var grid = me.getView().down(gridName);
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length > 0 || removedRecords.length > 0) {
      isThere = true;
    }

    return isThere;
  },

  onStore_commitChanges: function (gridName) {
    var me = this;

    var grid = me.getView().down(gridName);
    var store = grid.getStore();

    store.commitChanges(); // 수정된 상태를 수정되지 않은 상태처럼 만듬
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

  onSet_BtnText: function (btn, defaultText, menu, skipSearch) {
    var me = this;

    var settingDate = getServerDateSync(),
      toDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      toDate.setMonth(toDate.getMonth() - 1);

      if (
        btn.itemId == 'btn_SearchDate02' ||
        btn.itemId == 'btn_SearchDate03'
      ) {
        toDate = null;
        fromDate = null;
      }
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
    } else {
      if (gubun == '01') {
        toDate.setDate(toDate.getDate());
      } else if (gubun == '02') {
        toDate.setDate(toDate.getDate() - 7);
      } else if (gubun == '03') {
        toDate.setMonth(toDate.getMonth() - 1);
      } else if (gubun == '04') {
        toDate.setFullYear(toDate.getFullYear() - 1);
      } else if (gubun == '05') {
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);

      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();
      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(toDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(fromDate, 'Y/m/d');
    }

    btn.setText(settingText);

    // 옵션 초기화 중이면 조회 안 함
    if (skipSearch === true) {
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#serchCustName').getValue(),
      search2 = me.getView().down('#SearchItem').getValue(),
      search3 = me.getView().down('#SearchMaterialName').getValue(),
      search4 = me.getView().down('#SearchMaterialSpec').getValue(),
      search5 = me.getView().down('#serchOrderNo').getValue(),
      search6 = me.getView().down('#serchCustOrderNo').getValue(),
      search7 = me.getView().down('#serchSaleDeptName').getValue();

    if (
      search1 ||
      search2 ||
      search3 ||
      search4 ||
      search5 ||
      search6 ||
      search7
    ) {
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
    me.getView().down('#SearchMaterialName').setValue('');
    me.getView().down('#SearchMaterialSpec').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
    me.getView().down('#serchCustOrderNo').setValue('');
    me.getView().down('#serchSaleDeptName').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboOrderGbn2').getValue(),
      opt3 = me.getView().down('#tfSaleManName').getValue(),
      opt4 = me.getView().down('#tfSaleManCode').getValue();

    if (opt1 || opt2 || opt3 || opt4) {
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
    me.getView().down('#tfSaleManName').setValue('');
    me.getView().down('#tfSaleManCode').setValue('');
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

    if (item && item.xtype == 'textfield') {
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

    var store = this.getViewModel().getStore('cboStoreOrderGbn');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
  },

  onCellclick_OrderNo: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts,
  ) {
    var me = this;
    var grid = me.getView().down('#grid_OutExe2');
    var store = grid.getStore();

    if (!me.rRecord) {
      Ext.Msg.alert('알림', '출하계획대상을 선택하세요.');
      return;
    }

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

    if (dataIndex == 'M_ORDER_NO') {
      store.removeAll();
      store.clearData();

      var topStore = me.getViewModel().getStore('store_01');
      topStore.each(function (record, index) {
        if (record.get('SELECT_CHECK')) {
          record.set('SELECT_CHECK', false);
        }
      });

      store.add(me.rRecord.copy(null));
    }
  },

  onItemDblClick: function (view, record) {
    var me = this;
    var grid = me.getView().down('#grid_OutExe2');
    var store = grid.getStore();

    if (!me.rRecord) {
      Ext.Msg.alert('알림', '출하계획대상을 선택하세요.');
      return;
    }
    store.removeAll();
    store.clearData();

    var topStore = me.getViewModel().getStore('store_01');
    topStore.each(function (record, index) {
      if (record.get('SELECT_CHECK')) {
        record.set('SELECT_CHECK', false);
      }
    });

    store.add(me.rRecord.copy(null));
  },

  onBtn_MoveOutPlan: function (btn) {
    var me = this;

    var iStore = me.getViewModel().getStore('store_01');

    var grid = me.getView().down('#grid_OutExe2'); // 출하계획 grid
    var store = grid.getStore();
    var isThere = false;

    iStore.each(function (rec) {
      if (rec.get('SELECT_CHECK')) {
        isThere = true;
      }
    });

    if (!isThere) {
      Ext.Msg.alert('알림', '출하계획대상을 선택하세요.');
      return;
    }
    store.removeAll();
    store.clearData();

    //체크된 record 배열에 담기
    var recArr = [];
    var topStore = me.getViewModel().getStore('store_01');

    // 오늘 일자
    var today = Ext.Date.format(getServerDateSync(), 'Ymd');

    topStore.each(function (record, index) {
      if (record.get('SELECT_CHECK')) {
        var orderUnitQty = parseInt(record.get('ORDER_UNIT_QTY'), 10) || 0;
        var shippedUnitQty = parseInt(record.get('KI_SHIP_UNIT_QTY'), 10) || 0;

        record.set('SHIP_UNIT_QTY', orderUnitQty - shippedUnitQty); // 출하계획량 => 수주량 - 기출하계획량

        record.set(
          'SHIPPLAN_DATE',
          Ext.util.Format.date(record.get('SHIPPLAN_DATE'), 'Ymd') || today,
        );
        record.set('SHIP_GBN', record.get('M_SHIP_GBN'));
        record.set('M_ORDER_NO', record.get('ORDER_NO'));
        record.set('M_ORDER_GBN', record.get('ORDER_GBN_NAME'));
        record.set('M_ORDER_HISTNO', record.get('ORDER_HISTNO'));
        record.set('M_ORDER_SEQNO', record.get('ORDER_SEQNO'));
        record.set('SHIPPLAN_SEQ', '');

        // orderAmountTotal += parseFloat(record.get('ORDER_AMOUNT') || 0);
        // orderTaxAmountTotal += parseFloat(record.get('ORDER_TAX_AMOUNT') || 0);

        recArr.push(record.copy(null));
      }
    });

    // var totalOrderAmount = orderAmountTotal + orderTaxAmountTotal;

    // // 화면 필드에 값 넣기
    // me.getView().down('#ORDER_AMOUNT_TOTAL').setValue(orderAmountTotal);
    // me.getView().down('#ORDER_TAX_AMOUNT_TOTAL').setValue(orderTaxAmountTotal);
    // me.getView().down('#TOTAL_ORDER_AMOUNT').setValue(totalOrderAmount);

    store.add(recArr);

    me.onCal();
  },

  onCal: function () {
    var me = this;

    var orderAmountTotal = 0;
    var orderTaxAmountTotal = 0;

    var topStore = me.getViewModel().getStore('gridStore_OutExe2');
    topStore.each(function (record, index) {
      // 안전한 숫자 변환과 소수점 처리
      var shipQty = parseFloat(record.get('SHIP_UNIT_QTY')) || 0;
      var orderPrice = parseFloat(record.get('ORDER_PRICE')) || 0;

      var lineAmount = shipQty * orderPrice;
      var lineTax = lineAmount * 0.1;

      // 소수점 반올림 처리
      orderAmountTotal += Math.round(lineAmount);
      orderTaxAmountTotal += Math.round(lineTax);
    });

    var totalOrderAmount = orderAmountTotal + orderTaxAmountTotal;

    // 화면 필드에 값 설정
    me.getView().down('#ORDER_AMOUNT_TOTAL').setValue(orderAmountTotal);
    me.getView().down('#ORDER_TAX_AMOUNT_TOTAL').setValue(orderTaxAmountTotal);
    me.getView().down('#TOTAL_ORDER_AMOUNT').setValue(totalOrderAmount);
  },

  // 출하 계획 grid 조회 버튼
  onBtn_onViewOfDate: function (btn) {
    var me = this;

    var Open_WSA411_VW = Ext.create('iPlusERP.view.SA.WSA410.WSA411_VW', {});
    Open_WSA411_VW.showWindowFlag = true;

    var win = Ext.create('Ext.window.Window', {
      title: '출하계획현황',
      width: '80%',
      height: '80%',
      layout: 'fit',
      items: [Open_WSA411_VW],
      bbar: {
        ui: 'footer',
        items: [
          '->',
          {
            xtype: 'button',
            text: replaceLocale('적용'),
            ui: 'btnCls_other2',
            listeners: {
              click: function (btn) {
                me.ondataLoad411to401(btn);
              },
            },
          },
          {
            xtype: 'button',
            text: replaceLocale('닫기'),
            ui: 'btnCls_other5',
            listeners: {
              click: function (btn) {
                btn.up('window').close();
              },
            },
          },
        ],
      },
    });

    win.show();
    win.down('commonToolbar2').setHidden(true);
    win.down('WSA411_VW').getController().onView();

    win
      .down('#grid_01')
      .on(
        'cellclick',
        function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
          const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

          if (dataIndex == 'SHIPPLAN_SEQ') {
            var orderGubun = win.down('#cboOrderGbn2').getValue()
              ? win.down('#cboOrderGbn2').getValue().toString()
              : ''; // 수주구분
            var plantCode = win.down('#cboPlant').getValue()
              ? win.down('#cboPlant').getValue().toString()
              : ''; // 사업장
            var shipplanDate = Ext.util.Format.date(
              record.get('SHIPPLAN_DATE'),
              'Ymd',
            );

            me.onView_OutDetail(
              record.get('SHIPPLAN_SEQ'),
              shipplanDate,
              orderGubun,
              plantCode,
            );
            win.close();
          }
        },
      );
  },

  // 출하계획 grid 조회
  onView_OutDetail: function (
    shipplanSeq,
    shipPlanDate,
    orderGubun,
    plantCode,
  ) {
    var me = this;
    var store = me.getViewModel().getStore('gridStore_OutExe2');
    // console.log(plantCode);

    store.load({
      params: {
        FACTORY: gFactoryCode,
        SHIPPLAN_SEQ: shipplanSeq,
        SHIPPLAN_DATE: shipPlanDate,
        ORDER_GUBUN: orderGubun,
        PLANT_CODE: plantCode,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          me.onCal();
        }
      },
    });
  },

  onBtn_applyShipPlanInfo: function (btn, gbn) {
    var me = this;
    var grid = me.getView().down('#grid_OutExe2');
    var store = grid.getStore();

    var shipPlanDate = me.getView().down('#df_ShipPlanDate').getValue(),
      shipGbn = me.getView().down('#df_ShipGbn').getValue();

    if (store.getCount() == 0) {
      Ext.Msg.alert('알림', '조회된 내역이 없습니다.');
      return;
    }

    if (gbn == '1') {
      store.each(function (record, index) {
        record.set('SHIPPLAN_DATE', shipPlanDate);
      });
    } else if (gbn == '2') {
      if (!shipGbn) {
        Ext.Msg.alert('알림', '배송방법을 선택하세요.');
        return;
      }

      store.each(function (record, index) {
        record.set('SHIP_GBN', shipGbn);
      });
    }
  },

  onInt_OutExe2: function () {
    var me = this;

    //		me.getView().down('#form_Main').getForm().reset();

    var grid = me.getView().down('#grid_OutExe2');
    var store = grid.getStore();

    store.removeAll();
    store.clearData();
  },

  onDateSelect: function (dp, date) {
    var me = this;

    var grid = me.getView().down('#grid_OutExe2');
    var store = grid.getStore();

    if (store.getCount() == 0) {
      return;
    }

    store.each(function (record, index) {
      record.set('SHIPPLAN_DATE', date);
    });
  },

  onCalPrice: function (record) {
    var me = this;

    var orderAmountTotal =
      me.getView().down('#ORDER_AMOUNT_TOTAL').getValue() -
      record.get('ORDER_AMOUNT');
    var orderTaxAmountTotal =
      me.getView().down('#ORDER_TAX_AMOUNT_TOTAL').getValue() -
      record.get('ORDER_TAX_AMOUNT');
    var totalOrderAmount = orderAmountTotal + orderTaxAmountTotal;

    // 화면 필드에 값 넣기
    me.getView().down('#ORDER_AMOUNT_TOTAL').setValue(orderAmountTotal);
    me.getView().down('#ORDER_TAX_AMOUNT_TOTAL').setValue(orderTaxAmountTotal);
    me.getView().down('#TOTAL_ORDER_AMOUNT').setValue(totalOrderAmount);
  },

  onbeforecheckchange: function (column, rowIndex, checked, record) {
    // 체크box 비활성화
    var me = this;

    var grid = me.getView().down('#grid_OutExe2');
    var store = grid.getStore();

    if (!record.get('SHIPPLAN_SEQ')) {
      store.remove(record);
      me.onCalPrice(record);
    }
  },

  ondataLoad411to401: function (btn) {
    var me = this;

    var win = btn.up('window');
    var wingrid = win.down('#grid_01');
    var winstore = wingrid.getStore();

    var selectedRecords = winstore.getRange().filter(function (record) {
      return record.get('SELECT_FLAG') === true;
    });

    // var orderAmountTotal = 0;
    // var orderTaxAmountTotal = 0;

    var grid = me.getView().down('#grid_OutExe2');
    var store = grid.getStore();

    store.removeAll();
    store.clearData();

    selectedRecords.forEach(function (record) {
      // console.log(record);
      record.set('M_ORDER_NO', record.get('ORDER_NO'));
      record.set('M_ORDER_SEQNO', record.get('ORDER_SEQNO'));
      record.set('M_ORDER_HISTNO', record.get('ORDER_HISTNO'));
      record.set('M_SALE_CHARGE_NAME', record.get('SALE_CHARGE_NAME'));
      record.set('M_ORDER_GBN', record.get('ORDER_GBN_NAME'));
      record.set('M_ORDER_DATE', record.get('ORDER_DATE'));
      record.set('M_CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
      record.set('ORDER_UNIT_QTY', record.get('ORDER_QTY'));
      store.add(record.data);
      //   orderAmountTotal += parseFloat(record.get('ORDER_AMOUNT') || 0);
      //   orderTaxAmountTotal += parseFloat(record.get('ORDER_TAX_AMOUNT') || 0);
    });

    // var totalOrderAmount = orderAmountTotal + orderTaxAmountTotal;

    // // 화면 필드에 값 넣기
    // me.getView().down('#ORDER_AMOUNT_TOTAL').setValue(orderAmountTotal);
    // me.getView().down('#ORDER_TAX_AMOUNT_TOTAL').setValue(orderTaxAmountTotal);
    // me.getView().down('#TOTAL_ORDER_AMOUNT').setValue(totalOrderAmount);

    me.onCal();

    win.close();
  },

  onHeaderClick: function (ct, column, e) {
    // allowBulkInput이 true인 컬럼만 처리
    if (column.allowBulkInput) {
      this.showBulkInputPopup(column, e.getXY());
    }
  },

  showBulkInputPopup: function (column, position) {
    var me = this;

    // 기존 팝업이 있으면 닫기
    if (this.bulkInputPopup && !this.bulkInputPopup.destroyed) {
      this.bulkInputPopup.close();
    }

    // 공통 팝업 생성
    this.bulkInputPopup = Ext.create(
      'iPlusERP.view.common.window.BulkInputPopup',
      {
        targetView: me.getView(),
        targetGrid: column.up('grid'),
        targetColumn: column,
      },
    );

    this.bulkInputPopup.show();
  },
});
