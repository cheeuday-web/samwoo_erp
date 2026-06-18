/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주발주등록
 * 파  일  명 : WPR202Controller
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 외주발주등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR204Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR204',

  rRecord: false,
  rRowKey: false,
  rCheckRecord: false,

  rOutRecord: false,

  init: function () {
    this.control({
      WPR204: {},
      'WPR204 #gridOutOrder': {
        cellclick: 'onCellClick_ROW',
      },
      'WPR204 #gridOrderItem': {
        cellclick: 'onCellClick_MATERIAL_CODE',
      },
      'WPR204 #gridOutSourcingOutItem': {
        headerclick: 'onHeaderClick',
      },
      'WPR204 button': {
        click: this.onBtn_Click,
      },
      'WPR204 textfield': {
        keyup: this.onKeyUp,
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
    });
  },

  onCellClick_ROW: function (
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

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'OUTORDER_NO') {
      me.rRecord = record;
      me.rRowKey = record.get('ROW_KEY');
      me.rOutRecord = false;

      me.onSetForm();
      me.onViewList();
      me.onViewOutList();
      me.onViewOutProcessList();
      return;
    }
  },

  onCellClick_MATERIAL_CODE: function (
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

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'MATERIAL_CODE') {
      if (!me.rRecord) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('외주발주를 먼저 저장하세요.')
        );
        return;
      }

      me.rOutRecord = record;

      const tabPanel = me.getView().down('#tabpanelMain');
      tabPanel.setActiveTab(1);

      me.onViewOutList();
      me.onViewOutProcessList();
      return;
    }
  },

  onNew: function () {
    var me = this;

    me.rRecord = false;
    me.rRowKey = false;

    me.rOutRecord = false;

    const form = me.getView().down('form').getForm();
    form.reset();

    var fields = form.getFields().items;
    Ext.each(fields, function (field) {
      field.readOnlyCls = 'fieldReadOnlyCls';
      if (!field.defaultReadOnly) {
        field.setReadOnly(false);
      }
    });

    me.getView().down('#btn_OptionAllReset').click();

    const tabPanel = me.getView().down('#tabpanelMain');
    tabPanel.setActiveTab(0);

    me.getView().down('#btn_MoveOutItem').setDisabled(true);
    me.getView().down('#btn_OutOrderList').setDisabled(false);

    me.onViewList();
    me.onViewOutList();
    me.onViewOutProcessList();
  },

  onView: function () {
    var me = this;

    const grid = me.getView().down('#gridOutOrder');
    const store = me.getViewModel().getStore('gridStoreOutOrder');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        SEARCH_NAME: me.getView().down('#txtSearch1').getValue(),
        CUSTOMER_NAME: me.getView().down('#txtSearch2').getValue(),
        OUTORDER_NO: me.getView().down('#txtSearch3').getValue(),
        ORDER_NO: me.getView().down('#txtSearch4').getValue(),
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.getView().getEl().unmask();
            return;
          }

          let findRecord = store.findRecord(
            'ROW_KEY',
            me.rRowKey ? me.rRowKey : '',
            0,
            false,
            false,
            true
          );
          if (!findRecord) {
            findRecord = store.getAt(0);
          }

          grid.setSelection(findRecord);
          grid.getView().focusRow(findRecord, true);

          me.rRecord = findRecord;

          me.onSetForm();
          me.onViewList();
          me.onViewOutList();
          me.onViewOutProcessList();

          me.getView().getEl().unmask();
        }
      },
    });
  },

  onViewOne: function (record) {
    var me = this;

    me.getView()
      .down('#df_Search01_FromDate')
      .setValue(record.get('ORDER_DATE'));
    me.getView().down('#df_Search01_ToDate').setValue(record.get('ORDER_DATE'));

    const fromDate = me.getView().down('#df_Search01_FromDate').getValue();
    const toDate = me.getView().down('#df_Search01_ToDate').getValue();

    const settingText =
      '발주일' +
      ' ' +
      Ext.util.Format.date(fromDate, 'Y/m/d') +
      '~' +
      Ext.util.Format.date(toDate, 'Y/m/d');

    me.getView().down('#btn_SearchDate01').setText(settingText);

    const grid = me.getView().down('#gridOutOrder');
    const store = me.getViewModel().getStore('gridStoreOutOrder');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        SEARCH_NAME: me.getView().down('#txtSearch1').getValue(),
        CUSTOMER_NAME: me.getView().down('#txtSearch2').getValue(),
        OUTORDER_NO: record.get('OUTORDER_NO'),
        ORDER_NO: '',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          let findRecord = store.findRecord(
            'ROW_KEY',
            me.rRowKey ? me.rRowKey : '',
            0,
            false,
            false,
            true
          );
          if (!findRecord) {
            findRecord = store.getAt(0);
          }

          grid.setSelection(findRecord);
          grid.getView().focusRow(findRecord, true);

          me.rRecord = findRecord;

          me.onSetForm();
          me.onViewList();
          me.onViewOutList();
          me.onViewOutProcessList();
        }
      },
    });
  },

  onSetForm: function () {
    var me = this;

    const form = me.getView().down('form').getForm();
    form.reset();
    form.loadRecord(me.rRecord);

    me.getView().down('#btn_MoveOutItem').setDisabled(false);
    me.getView().down('#btn_OutOrderList').setDisabled(true);

    const tabPanel = me.getView().down('#tabpanelMain');
    tabPanel.setActiveTab(0);

    // var fields = form.getFields().items;
    // if (me.rRecord.get('CLOSE_FLAG') == '1') {
    //     Ext.each(fields, function (field) {
    //         field.readOnlyCls = 'fieldReadOnlyCls';
    //         field.setReadOnly(true);
    //     });

    //     me.getView().down('#btn_OutOrderList').setDisabled(true);
    //     me.getView().down('#btn_MoveOutItem').setDisabled(true);
    // } else {
    //     Ext.each(fields, function (field) {
    //         field.readOnlyCls = 'fieldReadOnlyCls';
    //         if (!field.defaultReadOnly) {
    //             field.setReadOnly(false);
    //         }
    //     });

    //     me.getView().down('#btn_OutOrderList').setDisabled(false);
    //     me.getView().down('#btn_MoveOutItem').setDisabled(false);
    // }
  },

  onViewList: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreOrderItem');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        OUTORDER_NO: me.rRecord ? me.rRecord.get('OUTORDER_NO') : '',
        USR_ID: gUserId,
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

  onReg: function () {
    var me = this;

    // if (me.rRecord) {

    //     if (me.rRecord.get('CLOSE_FLAG') == '1') {
    //         Ext.Msg.alert(replaceLocale('알림'), replaceLocale('마감된 데이터는 변경할 수 없습니다.'));
    //         return;
    //     }
    // }

    // 그리드 유효성 체크!
    if (!me.onCheckTPR807()) {
      return;
    }

    const form = me.getView().down('form').getForm();

    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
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
            url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_01_IUD',
            params: {
              TPR806VO: Ext.encode(me.onItemsTPR806(form, 'IU')),
              TPR807VO: Ext.encode(me.onItemsTPR807('IU')),
            },
            success: function (response) {
              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                me.getView().getEl().unmask();
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }

              me.rRowKey = obj.OUTORDER_NO;

              showToast(TITLE_INFO, MESSAGE_REG);

              me.getView().down('#btn_OptionAllReset').click(); // 옵션 초기화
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

  onDelete: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    const form = me.getView().down('form').getForm();

    // if (!form.isValid()) {
    //     Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
    //     return;
    // }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('삭제 할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_01_IUD',
            params: {
              TPR806VO: Ext.encode(me.onItemsTPR806(form, 'D')),
              TPR807VO: Ext.encode(me.onItemsTPR807('D')),
            },
            success: function (response) {
              me.getView().getEl().unmask();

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

              me.rRowKey = obj.OUTORDER_NO;

              showToast(TITLE_INFO, MESSAGE_REG);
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

  onCheckTPR807: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down('#gridOrderItem');
    const store = me.getViewModel().getStore('gridStoreOrderItem');

    // var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    // var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    // if (modifiedRecords.length == 0 && removedRecords.length == 0) {
    //     Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
    //     return;
    // }

    if (store.getCount() == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('외주발주 품목이 없습니다.')
      );
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (!record.get('ORDER_QTY')) {
        onCellEditFocusAlert(i, 'ORDER_QTY', grid);
        return;
      }

      if (!record.get('ORDER_UPRICE')) {
        onCellEditFocusAlert(i, 'ORDER_UPRICE', grid);
        return;
      }

      if (!record.get('DELIVERY_DATE')) {
        onCellEditFocusAlert(i, 'DELIVERY_DATE', grid);
        return;
      }
    }

    return isThere;
  },

  onItemsTPR806: function (form, iud) {
    var me = this;

    const record = form.getValues();
    record.FACTORY_CODE = gFactoryCode;
    record.OPMAN_CODE = gUserId;
    record.IUD = iud;

    return record;
  },

  onItemsTPR807: function (iud) {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStoreOrderItem');
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.data.DELIVERY_DATE = Ext.util.Format.date(
          record.get('DELIVERY_DATE'),
          'Ymd'
        );

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);

        if (iud == 'IU') {
          record.set('IUD', record.get('DELETE') ? 'D' : 'IU');
        } else if (iud == 'D') {
          record.set('IUD', 'D');
        }
        items.push(record.data);
      }
    }

    return items;
  },

  onBtnMoveOutItem: function (btn) {
    var me = this;

    // let isThere = false;
    // const store = me.getViewModel().getStore('gridStoreOrderItem');
    // store.each(function (record) {
    //     if (record.get('SELECT')) {
    //         isThere = true;
    //         me.rOutRecord = record;
    //     }
    // });

    // if (!isThere) {
    //     Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
    //     return;
    // }

    if (!me.rOutRecord) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
      return;
    }

    const tabPanel = me.getView().down('#tabpanelMain');
    tabPanel.setActiveTab(1);

    me.onViewOutList();
    me.onViewOutProcessList();
  },

  onViewOutList: function (selRecord) {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreOutSourcingOutItem');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        OUTPUT_REQ_NO: '',
        ORDER_NO: me.rOutRecord ? me.rOutRecord.get('ORDER_NO') : '',
        ORDER_HISTNO: me.rOutRecord ? me.rOutRecord.get('ORDER_HISTNO') : '',
        ORDER_SEQNO: me.rOutRecord ? me.rOutRecord.get('ORDER_SEQNO') : '',
        REQ_QTY: me.rOutRecord ? me.rOutRecord.get('ORDER_QTY') : '',
        WAREHOUSE_CODE: me.rRecord ? me.rRecord.get('CUSTOMER_CODE') : '',
        WAREHOUSE_NAME: me.rRecord ? me.rRecord.get('CUSTOMER_NAME') : '',
        USR_ID: gUserId,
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

  onViewOutProcessList: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreOutSourcingOutItemList');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        OUTORDER_NO: me.rOutRecord ? me.rOutRecord.get('OUTORDER_NO') : '',
        OUTORDER_SEQNO: me.rOutRecord
          ? me.rOutRecord.get('OUTORDER_SEQNO')
          : '',
        USR_ID: gUserId,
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

  onBtnOutOrderList: function (btn) {
    var me = this;

    // if (!me.getView().down('#tf_CUSTOMER_CODE').validate()) {
    //     Ext.Msg.alert(replaceLocale('알림'), replaceLocale('외주처를 선택하세요.'));
    //     return;
    // }

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('외주발주 대상 조회'),
      width: '70%',
      height: '60%',
      layout: 'fit',
      bodyPadding: 5,
      maximizable: true,
      items: [
        {
          xtype: 'gridpanel',
          flex: 1,
          stateful: true,
          stateId:
            'WPR204_WindowGrid_V2' +
            window.sessionStorage.getItem('loginFlagUser'),
          store: Ext.create('Ext.data.Store', {
            autoLoad: false,
            fields: [
              { name: 'SELECT', type: 'bool' },
              { name: 'DIRECT_ORDER_QTY', type: 'number' },
              { name: 'PROD_PLAN_QTY', type: 'number' },
              { name: 'OUT_ORDERED_QTY', type: 'number' },
              { name: 'ORDER_UPRICE', type: 'number' },
              { name: 'OUT_ORDER_QTY', type: 'number' },
              {
                name: 'DIRECT_DUE_DATE',
                type: 'date',
                dateReadFormat: 'Ymd',
                dateWriteFormat: 'Ymd',
              },
              {
                name: 'ORDER_DATE',
                type: 'date',
                dateReadFormat: 'Ymd',
                dateWriteFormat: 'Ymd',
              },
              {
                name: 'DELIVERY_DATE',
                type: 'date',
                dateReadFormat: 'Ymd',
                dateWriteFormat: 'Ymd',
              },
              { name: 'OUT_SOURCING_ORDER_CLOSING_FLAG', type: 'bool' },
              { name: 'INPUT_QTY', type: 'number' },
              { name: 'KI_ORDER_QTY', type: 'number' },
              { name: 'ORDER_QTY', type: 'number' },
              { name: 'ORDER_UPRICE', type: 'number' },
              { name: 'ORDER_AMOUNT', type: 'number' },
            ],
            proxy: {
              type: 'ajax',
              url:
                Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_ORDER_NO_LIST',
              reader: {
                type: 'json',
                rootProperty: 'data',
              },
            },
          }),
          // listeners: {
          //     render: function (grid) {
          //         const store = grid.getStore();
          //         store.load({
          //             params: {
          //                 FACTORY_CODE: gFactoryCode,
          //                 FROM_DATE: Ext.util.Format.date(win.down('#FROM_DATE').getValue(), 'Ymd'),
          //                 TO_DATE: Ext.util.Format.date(win.down('#TO_DATE').getValue(), 'Ymd'),
          //                 SEARCH_NAME: '',
          //                 OUT_CUSTOMER_CODE: me.getView().down('#tf_CUSTOMER_CODE').getValue(),
          //                 USR_ID: gUserId
          //             },
          //             callback: function (records, op, success) {
          //                 if (success) {
          //                     if (records.length == 1) {
          //                         return;
          //                     }
          //                 }
          //             }
          //         });
          //     }
          // },
          tbar: [
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('의뢰일'),
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'datefield',
                  value: Ext.Date.add(getServerDateSync(), Ext.Date.MONTH, -1),
                  itemId: 'FROM_DATE',
                  enableKeyEvents: true,
                  listeners: {
                    keyup: function (field, event) {
                      if (event.getKey() == event.ENTER) {
                        const grid = field.up('grid');
                        const store = grid.getStore();
                        me.onLoadStore_OUTORDER_NO(win, store);
                      }
                    },
                  },
                },
                {
                  xtype: 'datefield',
                  itemId: 'TO_DATE',
                  value: getServerDateSync(),
                  enableKeyEvents: true,
                  listeners: {
                    keyup: function (field, event) {
                      if (event.getKey() == event.ENTER) {
                        const grid = field.up('grid');
                        const store = grid.getStore();
                        me.onLoadStore_OUTORDER_NO(win, store);
                      }
                    },
                  },
                },
                {
                  xtype: 'textfield',
                  itemId: 'searchField',
                  emptyText: replaceLocale(
                    '거래처, 품목, 고객발주번호, 수주번호로 검색'
                  ),
                  inputType: 'search',
                  checkChangeBuffer: 300,
                  labelSeparator: '',
                  enableKeyEvents: true,
                  width: 300,
                  listeners: {
                    keyup: function (field, event) {
                      if (event.getKey() == event.ENTER) {
                        const grid = field.up('grid');
                        const store = grid.getStore();
                        me.onLoadStore_OUTORDER_NO(win, store);
                      }
                    },
                  },
                },
              ],
            },
            '->',
            {
              xtype: 'button',
              text: replaceLocale('조회'),
              margin: '0 5 0 0',
              iconCls: 'x-fas fa-search',
              ui: 'default-small',
              listeners: {
                click: function (btn) {
                  const grid = btn.up('grid');
                  const store = grid.getStore();
                  me.onLoadStore_OUTORDER_NO(win, store);
                },
              },
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('선택'),
              dataIndex: 'SELECT',
              locked: true,
              listeners: {
                beforecheckchange: function (
                  column,
                  rowIndex,
                  checked,
                  record
                ) {
                  var me = this;

                  if (checked && me.rRecord) {
                    if (record.get('CUSTOMER_CODE') != '') {
                      if (
                        me.rRecord.get('CUSTOMER_CODE') !=
                        record.get('CUSTOMER_CODE')
                      ) {
                        Ext.Msg.alert(
                          replaceLocale(TITLE_INFO),
                          replaceLocale('외주 거래처가 다릅니다.')
                        );
                        return false;
                      }
                    }
                  }
                },
                checkchange: function (column, rowIndex, checked, record) {
                  var me = this;

                  column.up('grid').setSelection(record);

                  var isThere = false;
                  var store = column.up('grid').getStore();
                  store.each(function (rec, index) {
                    if (rec.get('SELECT') && rec.get('CUSTOMER_CODE') != '') {
                      me.rRecord = rec;
                      isThere = true;
                    }
                  });

                  me.rRecord = isThere ? me.rRecord : false;
                },
              },
            },
            {
              text: replaceLocale('수주번호'),
              dataIndex: 'ORDER_NO',
              width: 110,
              align: 'center',
              locked: true,
            },
            {
              text: replaceLocale('생산상태'),
              align: 'center',
              width: 70,
              dataIndex: 'PROD_END_FLAG_NAME',
            },
            {
              text: replaceLocale('구분1'),
              align: 'center',
              width: 60,
              dataIndex: 'ORDER_GEN_GBN',
            },
            {
              text: replaceLocale('구분2'),
              align: 'center',
              width: 60,
              dataIndex: 'ORDER_GBN_NAME',
            },
            {
              text: replaceLocale('상태'),
              align: 'center',
              width: 60,
              dataIndex: 'STATUS_GBN_NAME',
            },
            {
              text: replaceLocale('국내수출'),
              align: 'center',
              width: 70,
              dataIndex: 'SALE_OVERSEA_NAME',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('수주일'),
              dataIndex: 'ORDER_DATE',
            },
            {
              text: replaceLocale('거래처명'),
              width: 200,
              dataIndex: 'O_CUSTOMER_NAME',
            },
            {
              text: replaceLocale('품목코드'),
              align: 'center',
              dataIndex: 'ITEM_CODE',
            },
            {
              text: replaceLocale('품목명'),
              width: 200,
              dataIndex: 'ITEM_NAME',
            },
            {
              text: replaceLocale('규격'),
              dataIndex: 'ITEM_SPEC',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('수주량'),
              dataIndex: 'ORDER_QTY',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('납기일'),
              dataIndex: 'DELIVERY_DATE',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('생산계획량'),
              dataIndex: 'PROD_PLAN_QTY',
            },
            {
              text: replaceLocale('비고'),
              width: 150,
              dataIndex: 'BIGO',
            },
            {
              text: replaceLocale('외주거래처명'),
              width: 200,
              dataIndex: 'CUSTOMER_NAME',
            },
            {
              text: replaceLocale('외주품목코드'),
              width: 110,
              align: 'center',
              dataIndex: 'MATERIAL_CODE',
            },
            {
              text: replaceLocale('외주품목명'),
              width: 200,
              dataIndex: 'MATERIAL_NAME',
            },
            {
              text: replaceLocale('외주품규격'),
              dataIndex: 'MATERIAL_SPEC',
            },
            {
              text: replaceLocale('제조사'),
              dataIndex: 'MANUFACTORY',
            },
            {
              text: replaceLocale('Part No'),
              dataIndex: 'PART_NO',
            },
            {
              text: replaceLocale('단위'),
              width: 60,
              align: 'center',
              dataIndex: 'UNIT_NAME',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('외주단가'),
              dataIndex: 'OUTORDER_UPRICE',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('작업지시량'),
              dataIndex: 'DIRECT_ORDER_QTY',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('기발주량'),
              dataIndex: 'OUT_ORDERED_QTY',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('발주대상량'),
              dataIndex: 'OUT_ORDER_QTY',
              renderer: function (value, meta, record) {
                meta.tdStyle =
                  'background-color: #4F92FF;color:#fff;font-weight: bold;';
                return Ext.util.Format.number(value, '0,000.###'); // 숫자 포맷 적용
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('현재고량'),
              dataIndex: 'NOW_QTY',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('작업일'),
              dataIndex: 'DIRECT_DUE_DATE',
            },
            {
              text: replaceLocale('참조사항'),
              width: 150,
              dataIndex: 'BIGO2',
            },
            {
              text: replaceLocale('사업장'),
              dataIndex: 'PLANT_NAME',
              align: 'center',
            },
          ],
        },
      ],
      buttons: [
        '->',
        {
          text: replaceLocale('적용'),
          listeners: {
            click: function (btn) {
              const grid = win.down('grid');
              const store = grid.getStore();

              let items = [];
              let isThere = false;
              store.each(function (record) {
                if (record.get('SELECT')) {
                  isThere = true;

                  const cpRecord = record.copy(null);
                  cpRecord.set('SELECT', false, { dirty: false });
                  cpRecord.set('OUTORDER_SEQNO', 0);
                  cpRecord.set('OUT_SOURCING_ORDER_CLOSING_FLAG', true, {
                    dirty: false,
                  });
                  cpRecord.set(
                    'KI_ORDER_QTY',
                    cpRecord.get('OUT_ORDERED_QTY'),
                    { dirty: false }
                  );
                  cpRecord.set('ORDER_QTY', cpRecord.get('OUT_ORDER_QTY'), {
                    dirty: false,
                  });
                  cpRecord.set(
                    'ORDER_UPRICE',
                    cpRecord.get('OUTORDER_UPRICE'),
                    { dirty: false }
                  );
                  cpRecord.set(
                    'ORDER_AMOUNT',
                    cpRecord.get('ORDER_QTY') * cpRecord.get('ORDER_UPRICE'),
                    { dirty: false }
                  );

                  cpRecord.set(
                    'DELIVERY_DATE',
                    cpRecord.get('DIRECT_DUE_DATE'),
                    {
                      dirty: false,
                    }
                  );
                  items.push(cpRecord);
                }
              });

              if (!isThere) {
                Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
                return;
              }

              const form = me.getView().down('form').getForm();
              form.reset();
              form.loadRecord(items[0]);

              const itemStore = me
                .getViewModel()
                .getStore('gridStoreOrderItem');
              itemStore.removeAll();
              itemStore.add(items);

              me.onSetAmount();

              win.close();
            },
          },
        },
        {
          text: replaceLocale('닫기'),
          ui: 'btnCls_other5',
          listeners: {
            click: function (btn) {
              btn.up('window').close();
            },
          },
        },
      ],
    });
    win.show();
  },

  onSetAmount: function () {
    var me = this;

    let amount = 0;
    const store = me.getViewModel().getStore('gridStoreOrderItem');
    store.each(function (record) {
      amount += record.get('ORDER_AMOUNT');
    });

    me.getView()
      .down('#nf_ORDER_AMOUNT')
      .setValue((amount / 11) * 10);
    me.getView()
      .down('#nf_ORDER_VAT')
      .setValue(amount / 11);
    me.getView().down('#nf_TOTAL_ORDER_AMOUNT').setValue(amount);
  },

  onLoadStore_OUTORDER_NO: function (win, store) {
    var me = this;

    store.reload({
      params: {
        FACTORY_CODE: gFactoryCode,
        FROM_DATE: Ext.util.Format.date(
          win.down('#FROM_DATE').getValue(),
          'Ymd'
        ),
        TO_DATE: Ext.util.Format.date(win.down('#TO_DATE').getValue(), 'Ymd'),
        SEARCH_NAME: win.down('#searchField').getValue(),
        OUT_CUSTOMER_CODE: me.getView().down('#tf_CUSTOMER_CODE').getValue(),
        USR_ID: gUserId,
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

  onOutPutCreate: function (btn) {
    var me = this;

    if (!me.onCheckTPR405()) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('저장 할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_03_IUD',
            params: {
              TCO102VO: Ext.encode(me.onItemsTCO102()),
              TPR501VO: Ext.encode(me.onItemsTPR501()),
              TPR502VO: Ext.encode(me.onItemsTPR502()),
            },
            success: function (response) {
              me.getView().getEl().unmask();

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
              me.onViewOutList(); // 사급자재 자재출고의뢰 등록
              me.onViewOutProcessList(); // 사급자재 출고의뢰 처리내역
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onOutPutDelete: function (btn) {
    var me = this;

    if (!me.onCheckTPR502()) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('삭제 할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_04_IUD',
            params: {
              TPR502VO: Ext.encode(me.onItemsTPR502Del()),
            },
            success: function (response) {
              me.getView().getEl().unmask();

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
              me.onViewOutList(); // 사급자재 자재출고의뢰 등록
              me.onViewOutProcessList(); // 사급자재 출고의뢰 처리내역
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onItemsTCO102: function () {
    var me = this;

    let record = {
      FACTORY_CODE: gFactoryCode,
      WAREHOUSE_CODE: me.rRecord ? me.rRecord.get('CUSTOMER_CODE') : '',
      WAREHOUSE_NAME: me.rRecord ? me.rRecord.get('CUSTOMER_NAME') : '',
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    };

    return record;
  },

  onItemsTPR501: function () {
    var me = this;

    let record = {
      FACTORY_CODE: gFactoryCode,
      OUTPUT_REQ_NO: '',
      OUT_DATE: Ext.util.Format.date(
        me.getView().down('#df_OUT_DATE').getValue(),
        'Ymd'
      ),
      ORDER_CHARGE: gUserId,
      ORDER_DEPT: gDeptCode,
      PLANT_CODE: gPlantCode,
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    };

    return record;
  },

  onItemsTPR502: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStoreOutSourcingOutItem');
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.data.OUTPUT_REQ_DATE = Ext.util.Format.date(
          record.get('OUTPUT_REQ_DATE'),
          'Ymd'
        );

        record.set('FROM_ORIGINAL_NO', me.rOutRecord.get('OUTORDER_NO'));
        record.set('FROM_ORIGINAL_SEQNO', me.rOutRecord.get('OUTORDER_SEQNO'));

        record.set('SELECT_MATERIAL_CODE', me.rOutRecord.get('MATERIAL_CODE'));
        record.set('ORDER_NO', me.rOutRecord.get('ORDER_NO'));
        record.set('ORDER_HISTNO', me.rOutRecord.get('ORDER_HISTNO'));
        record.set('ORDER_SEQNO', me.rOutRecord.get('ORDER_SEQNO'));

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');

        items.push(record.data);
      }
    }

    return items;
  },

  onItemsTPR502Del: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStoreOutSourcingOutItemList');
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('DELETE')) {
        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');

        items.push(record.data);
      }
    }

    return items;
  },

  onCheckTPR405: function () {
    var me = this;

    let isThere = true;
    let isChecked = false;

    const grid = me.getView().down('#gridOutSourcingOutItem');
    const store = me.getViewModel().getStore('gridStoreOutSourcingOutItem');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT')) {
        isChecked = true;

        if (!record.get('OUTPUT_REQ_QTY')) {
          onCellEditFocusAlert(i, 'OUTPUT_REQ_QTY', grid);
          return;
        }

        if (!record.get('OUTPUT_REQ_DATE')) {
          onCellEditFocusAlert(i, 'OUTPUT_REQ_DATE', grid);
          return;
        }
      }
    }

    if (!isChecked) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
      return;
    }

    return isThere;
  },

  onCheckTPR502: function () {
    var me = this;

    let isThere = true;
    let isChecked = false;

    const grid = me.getView().down('#gridOutSourcingOutItemList');
    const store = me.getViewModel().getStore('gridStoreOutSourcingOutItemList');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('DELETE')) {
        isChecked = true;
      }
    }

    if (!isChecked) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
      return;
    }

    return isThere;
  },

  onBeforeEditOrderItem: function (editor, context) {
    var me = this;

    const record = context.record;
    if (record.get('INPUT_QTY') > 0) {
      return false;
    }
  },

  onEditOrderItem: function (editor, context) {
    var me = this;

    const record = context.record;
    if (record.get('DIRECT_ORDER_QTY') <= record.get('ORDER_QTY')) {
      record.set('OUT_SOURCING_ORDER_CLOSING_FLAG', true);
    } else {
      record.set('OUT_SOURCING_ORDER_CLOSING_FLAG', false);
    }

    if (context.field == 'ORDER_QTY' || context.field == 'ORDER_UPRICE') {
      record.set(
        'ORDER_AMOUNT',
        (record.get('ORDER_QTY') * record.get('ORDER_UPRICE')).toFixed(2)
      );
    }
  },

  onSearch_CUSTOMER_CODE: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().rWinApplyFlag = true;
    win.show();
  },

  onSetSingleCustomer: function (field, pRecord) {
    var me = this;

    const form = field.up('form').getForm();
    form.findField('CUSTOMER_CODE').setValue(pRecord.get('CUSTOMER_CODE'));
    form.findField('CUSTOMER_NAME').setValue(pRecord.get('CUSTOMER_NAME'));
    form.findField('CUST_TEL').setValue(pRecord.get('TELEPHONE_NO'));

    form
      .findField('CUST_CHARGE_NAME')
      .setValue(pRecord.get('CUST_CHARGE_NAME'));
    form.findField('CUST_FAX').setValue(pRecord.get('CUST_CHARGE_FAX'));
    form
      .findField('CUST_CHARGE_HP')
      .setValue(pRecord.get('CUST_CHARGE_HP_TEL'));
  },

  onPrint: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_SELECT_COUNT_GRID)
      );
      return;
    }

    var form = document.getElementById('printForm_WPR204');
    form.action = Ext.manifest.reportUrl + 'PR/WPR200/WPR204_REPORT.jsp?';
    form.target = 'viewerWPR204';
    form.method = 'POST';
    form.FACTORY_CODE.value = gFactoryCode;
    form.ORDER_NO.value = me.rRecord.get('OUTORDER_NO');
    form.EMPLOYEE_NO.value = gUserId;
    form.submit();
  },

  onAllCheckOutputReqDate: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreOutSourcingOutItem');
    store.each(function (record) {
      if (record.get('SELECT')) {
        record.set(
          'OUTPUT_REQ_DATE',
          me.getView().down('#df_OUTPUT_REQ_DATE').getValue(),
          'Ymd'
        );
      }
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 도착일 적용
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
      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 옵션 초기화
        break;
      }
    }
  },

  onKeyUp: function (field, event, options) {
    var me = this;

    switch (field.itemId) {
      case 'txtSearch1':
      case 'txtSearch2':
      case 'txtSearch3':
      case 'txtSearch4': {
        if (event.getKey() == event.ENTER) {
          var btn = me.getView().down('#btn_Search');
          this.onView_SearchField(btn);
        }
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '발주일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu, notViewFlag) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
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

    if (!notViewFlag) {
      me.onView();
    }
  },

  onView_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('검색어 설정됨') : replaceLocale('검색어')
      );

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('검색어'));
  },

  onView_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항')
      );

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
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
            true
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
        button.setText(replaceLocale(button.text.replace('설정됨', '')));
      }
    });
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (item && (item.xtype == 'textfield' || item.xtype == 'datefield')) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onFocusEnter: function (field) {
    var me = this;

    var btn = field.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  onHeaderClick: function (ct, column, e) {
    // allowBulkInput이 true인 컬럼만 처리
    if (column.allowBulkInput) {
      this.onShowBulkInputPopup(column, e.getXY());
    }
  },

  onShowBulkInputPopup: function (column, position) {
    var me = this;

    // 기존 팝업이 있으면 닫기
    if (this.bulkInputPopup && !this.bulkInputPopup.destroyed) {
      this.bulkInputPopup.close();
    }

    // 공통 팝업 생성
    this.bulkInputPopup = Ext.create(
      'iPlusERP.view.common.window.BulkInputPopup',
      {
        targetView: me.getView(), // 대상 메인뷰
        targetGrid: column.up('grid'), // 대상 그리드
        targetColumn: column, // 대상 컬럼
      }
    );

    this.bulkInputPopup.show();
  },
});
