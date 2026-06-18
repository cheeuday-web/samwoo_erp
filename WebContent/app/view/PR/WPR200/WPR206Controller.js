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
Ext.define('iPlusERP.view.PR.WPR200.WPR206Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR206',

  rRecord: false,
  rSecRecord: false,
  rCheckRecord: false,

  rRowKey: false,

  init: function () {
    this.control({
      WPR204: {},
      'WPR206 #gridFakeIn': {
        cellclick: 'onCellClick_ROW',
      },
      'WPR206 #gridFakeInItem': {
        cellclick: 'onCellClick_MATERIAL_CODE',
      },
      'WPR206 button': {
        click: this.onBtn_Click,
      },
      'WPR206 textfield': {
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
    if (dataIndex == 'INPUT_NO') {
      me.rRecord = record;
      me.rSecRecord = false;

      me.rRowKey = record.get('ROW_KEY');

      me.onSetForm();
      me.onViewList();
      me.onViewBomList();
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
          replaceLocale('외주가입고를 먼저 저장하세요.')
        );
        return;
      }

      me.rSecRecord = record;

      if (me.rRecord) {
      }
      const tabPanel = me.getView().down('#tabpanelMain');
      tabPanel.setActiveTab(1);

      me.onViewBomList();
      return;
    }
  },

  onNew: function () {
    var me = this;

    me.rRecord = false;
    me.rRowKey = false;

    me.rSecRecord = false;

    const form = me.getView().down('form').getForm();
    form.reset();

    var fields = form.getFields().items;
    Ext.each(fields, function (field) {
      field.readOnlyCls = 'fieldReadOnlyCls';
      if (!field.defaultReadOnly) {
        field.setReadOnly(false);
      }
    });

    me.getView().down('#btn_OptionAllReset').click(); // 옵션 초기화

    const tabPanel = me.getView().down('#tabpanelMain');
    tabPanel.setActiveTab(0);

    me.getView().down('#btn_MoveOutItem').setDisabled(true);
    me.getView().down('#btn_OutOrderList').setDisabled(false);

    me.onViewList();
    me.onViewBomList();
  },

  onView: function () {
    var me = this;

    const grid = me.getView().down('#gridFakeIn');
    const store = me.getViewModel().getStore('gridStoreFakeIn');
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
        SEARCH_NAME: me.getView().down('#txtSearch1').getValue(),
        OUTORDER_NO: me.getView().down('#txtSearch2').getValue(),
        INPUT_NO: me.getView().down('#txtSearch3').getValue(),
        ORDER_NO: me.getView().down('#txtSearch4').getValue(),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        SEARCH_INPUT_NO: '',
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
          me.onViewBomList();

          me.getView().getEl().unmask();
        }
      },
    });
  },

  onViewOne: function (record) {
    var me = this;

    me.getView()
      .down('#df_Search01_FromDate')
      .setValue(record.get('INPUT_DATE'));
    me.getView().down('#df_Search01_ToDate').setValue(record.get('INPUT_DATE'));

    const fromDate = me.getView().down('#df_Search01_FromDate').getValue();
    const toDate = me.getView().down('#df_Search01_ToDate').getValue();

    const settingText =
      '가입고일' +
      ' ' +
      Ext.util.Format.date(fromDate, 'Y/m/d') +
      '~' +
      Ext.util.Format.date(toDate, 'Y/m/d');

    me.getView().down('#btn_SearchDate01').setText(settingText);

    const grid = me.getView().down('#gridFakeIn');
    const store = me.getViewModel().getStore('gridStoreFakeIn');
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
        SEARCH_NAME: me.getView().down('#txtSearch1').getValue(),
        OUTORDER_NO: me.getView().down('#txtSearch2').getValue(),
        INPUT_NO: me.getView().down('#txtSearch3').getValue(),
        ORDER_NO: me.getView().down('#txtSearch4').getValue(),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        SEARCH_INPUT_NO: record.get('INPUT_NO'),
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onNew();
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
          me.onViewBomList();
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
  },

  onViewList: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreFakeInItem');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        INPUT_NO: me.rRecord ? me.rRecord.get('INPUT_NO') : '',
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

  onViewBomList: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreFakeInItemBom');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ITEM_CODE: me.rSecRecord ? me.rSecRecord.get('ITEM_CODE') : '',
        MATERIAL_CODE: me.rSecRecord ? me.rSecRecord.get('MATERIAL_CODE') : '',
        NEED_QTY: me.rSecRecord ? me.rSecRecord.get('INPUTING_QTY') : '',
        ORDER_NO: me.rSecRecord ? me.rSecRecord.get('ORDER_NO') : '',
        ORDER_HISTNO: me.rSecRecord ? me.rSecRecord.get('ORDER_HISTNO') : '',
        ORDER_SEQNO: me.rSecRecord ? me.rSecRecord.get('ORDER_SEQNO') : '',
        MODULE_REG_SEQ: me.rSecRecord
          ? me.rSecRecord.get('MODULE_REG_SEQ')
          : '',
        PROD_RESULT_SEQ: me.rSecRecord
          ? me.rSecRecord.get('PROD_RESULT_SEQ')
          : '',
        WAREHOUSE_CODE: me.rRecord ? me.rRecord.get('WAREHOUSE_CODE') : '',
        WAREHOUSE_NAME: me.rRecord ? me.rRecord.get('WAREHOUSE_NAME') : '',
        OUTORDER_NO: me.rSecRecord ? me.rSecRecord.get('OUTORDER_NO') : '',
        OUTORDER_SEQNO: me.rSecRecord
          ? me.rSecRecord.get('OUTORDER_SEQNO')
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

  onReg: function () {
    var me = this;

    // 그리드 유효성 체크!
    if (!me.onCheckTPR804()) {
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
            url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_01_IUD',
            params: {
              TPR803VO: Ext.encode(me.onItemsTPR803(form, 'IU')),
              TPR804VO: Ext.encode(me.onItemsTPR804('IU')),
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

              me.rRowKey = obj.INPUT_NO;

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

  onCheckTPR804Cnt: function () {
    var me = this;

    let isThere = true;
    let checkCnt = false;

    const grid = me.getView().down('#gridFakeInItem');
    const store = me.getViewModel().getStore('gridStoreFakeInItem');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT')) {
        checkCnt = true;
        return;
      }
    }

    if (!isThere) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_NO_COUNT_GRID);
      return;
    }

    return isThere;
  },

  onCheckTPR804: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down('#gridFakeInItem');
    const store = me.getViewModel().getStore('gridStoreFakeInItem');

    if (store.getCount() == 0) {
      Ext.Msg.alert(TITLE_INFO, '외주가입고 품목이 없습니다.');
      return;
    }
    // var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    // var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    // if (modifiedRecords.length == 0 && removedRecords.length == 0) {
    //     Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
    //     return;
    // }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (!record.get('INPUTING_QTY')) {
        onCellEditFocusAlert(i, 'INPUTING_QTY', grid);
        return;
      }

      if (!record.get('ORDER_UPRICE')) {
        onCellEditFocusAlert(i, 'ORDER_UPRICE', grid);
        return;
      }
    }

    return isThere;
  },

  onCheckTPR305: function () {
    var me = this;

    let isThere = true;
    let isChecked = false;

    const grid = me.getView().down('#gridFakeInItemBom');
    const store = me.getViewModel().getStore('gridStoreFakeInItemBom');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT')) {
        isChecked = true;

        if (!record.get('USE_QTY')) {
          onCellEditFocusAlert(i, 'USE_QTY', grid);
          return;
        }

        if (!record.get('WAREHOUSE_NAME')) {
          onCellEditFocusAlert(i, 'WAREHOUSE_NAME', grid);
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

  onItemsTPR803: function (form, iud) {
    var me = this;

    const record = form.getValues();
    record.FACTORY_CODE = gFactoryCode;
    record.OPMAN_CODE = gUserId;
    record.IUD = iud;

    return record;
  },

  onItemsTPR804: function (iud) {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStoreFakeInItem');
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      record.data.INPUT_DATE = Ext.util.Format.date(
        me.getView().down('#tf_INPUT_DATE').getValue(),
        'Ymd'
      );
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

    return items;
  },

  onItemsTPR305: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStoreFakeInItemBom');
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.set('ORDER_NO', me.rSecRecord.get('ORDER_NO'));
        record.set('ORDER_HISTNO', me.rSecRecord.get('ORDER_HISTNO'));
        record.set('ORDER_SEQNO', me.rSecRecord.get('ORDER_SEQNO'));
        record.set('MODULE_REG_SEQ', me.rSecRecord.get('MODULE_REG_SEQ'));
        record.set('PROD_RESULT_SEQ', me.rSecRecord.get('PROD_RESULT_SEQ'));

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');

        items.push(record.data);
      }
    }

    return items;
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
      msg: replaceLocale('삭제 할까요?<br>소모처리 내역도 함께 삭제됩니다.'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_01_IUD',
            params: {
              TPR803VO: Ext.encode(me.onItemsTPR803(form, 'D')),
              TPR804VO: Ext.encode(me.onItemsTPR804('D')),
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

              me.rRowKey = obj.INPUT_NO;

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

  onBtnFakeInputList: function (btn) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('외주가입고 대상 조회'),
      width: '70%',
      height: '60%',
      layout: 'fit',
      bodyPadding: 5,
      maximizable: true,
      items: [
        {
          xtype: 'gridpanel',
          flex: 1,
          // selModel: 'cellmodel',
          // viewConfig: {
          //     enableTextSelection: true,
          //     emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
          //     overItemCls: 'row-over-color-none'
          // },
          stateful: true,
          stateId:
            'WPR206_WindowGrid_V3' +
            window.sessionStorage.getItem('loginFlagUser'),
          store: Ext.create('Ext.data.Store', {
            groupField: ['CUSTOMER_NAME'],
            autoLoad: false,
            fields: [
              { name: 'SELECT', type: 'bool' },
              {
                name: 'ORDER_DATE',
                type: 'date',
                dateReadFormat: 'Ymd',
                dateWriteFormat: 'Ymd',
              },
              {
                name: 'OUT_DATE',
                type: 'date',
                dateReadFormat: 'Ymd',
                dateWriteFormat: 'Ymd',
              },
              { name: 'ORDER_QTY', type: 'number' },
              { name: 'INPUT_QTY', type: 'number' },
              { name: 'INPUTING_QTY', type: 'number' },
              { name: 'NOW_QTY', type: 'number' },
              { name: 'ORDER_UPRICE', type: 'number' },
              { name: 'ORDER_AMOUNT', type: 'number' },
              {
                name: 'DELIVERY_DATE',
                type: 'date',
                dateReadFormat: 'Ymd',
                dateWriteFormat: 'Ymd',
              },
              { name: 'SUM_OUTPUT_QTY', type: 'number' },
              {
                name: 'FIRST_OUTPUT_DATE',
                type: 'date',
                dateReadFormat: 'Ymd',
                dateWriteFormat: 'Ymd',
              },
            ],
            proxy: {
              type: 'ajax',
              url:
                Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_INPUT_NO_LIST',
              reader: {
                type: 'json',
                rootProperty: 'data',
              },
            },
          }),
          features: [
            {
              ftype: 'grouping',
              collapsible: true,
              startCollapsed: false,
              showSummaryRow: true,
              groupHeaderTpl:
                '<font style="font-weight:bold;color:#000;">외주처 - {name}</font> ({children.length})',
              expandTip: replaceLocale(
                '열기. CTRL + 클릭시 다른 모든 항목 닫힘'
              ),
              collapseTip: replaceLocale(
                '닫기. CTRL + 클릭시 다른 모든 항목 닫힘'
              ),
            },
          ],
          tbar: [
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('발주일'),
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0'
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
                        me.onLoadStore_INPUT_NO(win, store);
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
                        me.onLoadStore_INPUT_NO(win, store);
                      }
                    },
                  },
                },
                {
                  xtype: 'textfield',
                  itemId: 'searchField',
                  emptyText: replaceLocale(
                    '외주처 통합, 발주번호, 수주번호로 검색'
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
                        me.onLoadStore_INPUT_NO(win, store);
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
                  me.onLoadStore_INPUT_NO(win, store);
                },
              },
            },
          ],
          columns: [
            {
              text: 'No',
              align: 'center',
              width: 45,
              locked: true,
              renderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                var num = 0;
                store.each(function (r) {
                  if (r.get('CUSTOMER_NAME') == record.get('CUSTOMER_NAME')) {
                    num++;
                  }
                  return record != r;
                });
                return num;
              },
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                return '합계';
              },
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
                    if (
                      me.rRecord.get('CUSTOMER_CODE') !=
                      record.get('CUSTOMER_CODE')
                    ) {
                      Ext.Msg.alert(
                        replaceLocale(TITLE_INFO),
                        replaceLocale('거래처가 다릅니다.')
                      );
                      return false;
                    }
                  }
                },
                checkchange: function (column, rowIndex, checked, record) {
                  var me = this;

                  column.up('grid').setSelection(record);

                  var isThere = false;
                  var store = column.up('grid').getStore();
                  store.each(function (rec, index) {
                    if (rec.get('SELECT')) {
                      isThere = true;
                    }
                  });

                  me.rRecord = isThere ? record : false;
                },
              },
            },
            {
              text: replaceLocale('발주번호'),
              dataIndex: 'OUTORDER_NO',
              width: 110,
              align: 'center',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('발주일'),
              dataIndex: 'ORDER_DATE',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('불출요청일'),
              dataIndex: 'OUT_DATE',
            },
            // {
            //     text: replaceLocale('외주처'),
            //     width: 200,
            //     dataIndex: 'CUSTOMER_NAME'
            // },
            {
              text: replaceLocale('품목코드'),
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
              width: 200,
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
              text: replaceLocale('발주량'),
              dataIndex: 'ORDER_QTY',
              summaryType: 'sum',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('기가입고량'),
              dataIndex: 'INPUT_QTY',
              summaryType: 'sum',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('가입고대상량'),
              dataIndex: 'INPUTING_QTY',
              summaryType: 'sum',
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
              xtype: 'numbercolumn',
              text: replaceLocale('발주단가'),
              dataIndex: 'ORDER_UPRICE',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('발주금액'),
              dataIndex: 'ORDER_AMOUNT',
              summaryType: 'sum',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('납기일'),
              dataIndex: 'DELIVERY_DATE',
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'SUM_OUTPUT_QTY',
              text: replaceLocale('사급출고량'),
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'FIRST_OUTPUT_DATE',
              text: replaceLocale('사급출고일'),
            },
            {
              text: replaceLocale('비고'),
              width: 150,
              dataIndex: 'BIGO',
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
              let mainRecord = false;
              store.each(function (record) {
                if (record.get('SELECT')) {
                  isThere = true;

                  const cpRecord = record.copy(null);
                  mainRecord = cpRecord;
                  cpRecord.set('SELECT', false);
                  cpRecord.set('INPUT_SEQNO', 0);
                  cpRecord.set('PROD_RESULT_SEQ', 0);
                  cpRecord.set('CLOSING_FLAG', true, { dirty: false });
                  cpRecord.set('LOT_INFO', '');
                  cpRecord.set(
                    'ORDER_AMOUNT',
                    (
                      record.get('INPUTING_QTY') * record.get('ORDER_UPRICE')
                    ).toFixed(2),
                    { dirty: false }
                  );
                  items.push(cpRecord);
                }
              });

              if (!isThere) {
                Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
                return;
              }

              const form = me.getView().down('form').getForm();
              form
                .findField('CUSTOMER_CODE')
                .setValue(mainRecord.get('CUSTOMER_CODE'));
              form
                .findField('CUSTOMER_NAME')
                .setValue(mainRecord.get('CUSTOMER_NAME'));

              const itemStore = me
                .getViewModel()
                .getStore('gridStoreFakeInItem');
              itemStore.removeAll();
              itemStore.add(items);

              // me.onSetAmount();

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

  onLoadStore_INPUT_NO: function (win, store) {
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

  onBomProcess: function (btn) {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    // 그리드 유효성 체크!
    if (!me.onCheckTPR305()) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('선택건 소모처리 할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_03_IUD',
            params: {
              TPR305VO: Ext.encode(me.onItemsTPR305('IU')),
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
              me.onViewList();
              me.onViewBomList();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onSearch_WAREHOUSE_NAME: function (field) {
    var me = this;

    if (!me.rSecRecord) {
      return;
    }

    const win = Ext.create('iPlusERP.view.common.window.AddWareHouse');
    win.getController().pCtrl = me;
    win.getController().pLocation = field.up('grid');
    win.getController().pSingleFlag = true;
    win.getController().pTypeFlag = '2,4'; // TYPE_FLAG(1:판매창고 2:생산창고 3:자재창고 4:협력업체)
    win.getController().pNotUseFlag = '0'; // 불용재고

    win.show();
  },

  onClear_WAREHOUSE_NAME: function (field) {
    var me = this;

    if (!me.rSecRecord) {
      return;
    }

    field.setValue('');

    const grid = field.up('grid');
    const record = grid.getSelection()[0];
    record.set('WAREHOUSE_CODE', '');
    record.set('WAREHOUSE_NAME', '');
  },

  onSetSingleWareHouse: function (pGrid, pRecord) {
    var me = this;

    const record = pGrid.getSelection()[0];
    record.set('WAREHOUSE_CODE', pRecord.get('WAREHOUSE_CODE'));
    record.set('WAREHOUSE_NAME', pRecord.get('WAREHOUSE_NAME'));
  },

  onCheckChange_SELECT: function (columm, rowIndex, checked, record, e, eOpts) {
    var me = this;

    if (checked) {
      record.set('USE_QTY', record.get('INPUT_QTY') * record.get('REQ_QTY'));
    }
  },

  onBeforeEditInputItem: function (editor, context) {
    var me = this;

    const record = context.record;
    if (record.get('CNT') > 0) {
      return false;
    }
  },

  onEditInputItem: function (editor, context) {
    var me = this;

    const record = context.record;
    if (record.get('ORDER_QTY') <= record.get('INPUTING_QTY')) {
      record.set('CLOSING_FLAG', true);
    } else {
      record.set('CLOSING_FLAG', false);
    }

    if (context.field == 'INPUTING_QTY' || context.field == 'ORDER_UPRICE') {
      record.set(
        'ORDER_AMOUNT',
        (record.get('INPUTING_QTY') * record.get('ORDER_UPRICE')).toFixed(2)
      );
    }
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
      me.onSet_BtnText(btn, '가입고일', menu);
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
});
