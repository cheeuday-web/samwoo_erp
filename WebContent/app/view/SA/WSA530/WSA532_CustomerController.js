Ext.define('iPlusERP.view.SA.WSA530.WSA532_CustomerController', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA532_Customer',

  rTreeRecord: false,
  rGridRecord: false,
  pSingleFlag: true, // 싱글선택유무 (기본 : single)
  rWinApplyFlag: false, // 적용 팝업창 알림 유무

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 세틸할곳 메인
  pLocationSub: false, // 호출한 부모에서 세팅할곳 서브

  init: function () {
    this.control({
      'WSA532_Customer': {
        boxready: 'onBoxReady',
      },
      'WSA532_Customer button': {
        click: 'onBtnClick',
      },
      'WSA532_Customer #gridCustomer': {
        cellclick: 'onCellClickCustomer',
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    if (me.pSingleFlag) {
      //(기본) 선택박스 hidden
      me.getView()
        .down('#gridCustomer')
        .down('[dataIndex=SELECT]')
        .setHidden(true);
      me.getView().down('#btn_Apply').setHidden(true); //적용 버튼
      me.getView().down('#multiBtn').setHidden(true); //멀티
      me.getView().down('#gridSelect').setHidden(true);
    }
    //(상세검색에서 거래처 다중 선택을 위해 필요)
    else {
      me.getView()
        .down('#gridCustomer')
        .down('[dataIndex=SELECT]')
        .setHidden(false);
      me.getView().down('#btn_Apply').setHidden(false); //적용 버튼
      me.getView().down('#multiBtn').setHidden(false); //멀티
      me.getView().down('#gridSelect').setHidden(false);
    }

    me.onView();
  },

  onSetSearchName: function (searchName) {
    var me = this;

    // if (me.rSe)
    me.getView().down('#tf_Search').setValue(searchName);
  },

  onKeyUp_Search: function (field, event) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onView: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_Customer');
    store.load({
      params: {
        CUSTOMER_CODE: '',
        SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          me.getView().down('#tf_Search').focus();
        }
      },
    });
  },

  onCellClickCustomer: function (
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
    if (dataIndex == 'CUSTOMER_CODE') {
      // me.pCtrl.onSetSingleCustomer(me.pLocation, record);
      // me.getView().close();

      if (me.pSingleFlag == '1' || me.pSingleFlag) {
        if (me.rWinApplyFlag) {
          Ext.MessageBox.show({
            title: replaceLocale('적용'),
            msg: replaceLocale('거래처를 적용하시겠습니까?'),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            fn: function (msg) {
              if (msg == 'yes') {
                me.pCtrl.onSetSingleCustomer(me.pLocation, record);
                me.getView().close();
              }
            },
          });
        } else {
          me.pCtrl.onSetSingleCustomer(me.pLocation, record);
          me.getView().close();
        }
        return;
      }

      const selectStore = this.getViewModel().getStore('gridStoreSelect');
      if (me.pOverapFlag) {
        selectStore.add(record.copy(null));
      } else {
        if (
          !selectStore.findRecord(
            'MATERIAL_CODE',
            record.get('MATERIAL_CODE'),
            0,
            false,
            false,
            true
          )
        ) {
          selectStore.add(record);
        }
      }
    }
  },

  onClose: function () {
    var me = this;

    me.getView().close();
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
    }
  },

  onBtn_Right: function (btn) {
    var me = this;

    let isThare = false;

    const mainStore = me.getViewModel().getStore('gridStore_Customer');
    const selectStore = me.getViewModel().getStore('gridStoreSelect');

    mainStore.each(function (record) {
      if (record.get('SELECT')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.')
      );
      return;
    }

    var records = [];
    mainStore.each(function (record) {
      if (record.get('SELECT')) {
        record.set('SELECT', false);
        //중복이 필요할 경우 주석 해제 (현재는 필요없어서 주석처리함)
        // if (me.pOverapFlag || me.pOverapFlag == '1') {
        //     records.push(record.copy(null));
        // } else {
        //     if (!selectStore.findRecord('CUSTOMER_CODE', record.get('CUSTOMER_CODE'), 0, false, false, true)) {
        //         records.push(record.copy(null));
        //     }
        // }
        if (
          !selectStore.findRecord(
            'CUSTOMER_CODE',
            record.get('CUSTOMER_CODE'),
            0,
            false,
            false,
            true
          )
        ) {
          records.push(record.copy(null));
        }
      }
    });

    selectStore.add(records);
  },

  onBtn_DoubleRight: function (btn) {
    var me = this;

    const mainStore = me.getViewModel().getStore('gridStore_Customer');
    const selectStore = me.getViewModel().getStore('gridStoreSelect');

    if (mainStore.getCount() == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상이 없습니다.')
      );
      return;
    }

    var records = [];
    mainStore.each(function (record) {
      //중복이 필요할 경우 주석 해제 (현재는 필요없어서 주석처리함)
      // if (me.pOverapFlag || me.pOverapFlag == '1') {
      //     records.push(record.copy(null));
      // } else {
      //     if (!selectStore.findRecord('CUSTOMER_CODE', record.get('CUSTOMER_CODE'), 0, false, false, true)) {
      //         records.push(record.copy(null));
      //     }
      // }
      if (
        !selectStore.findRecord(
          'CUSTOMER_CODE',
          record.get('CUSTOMER_CODE'),
          0,
          false,
          false,
          true
        )
      ) {
        records.push(record.copy(null));
      }
    });

    selectStore.add(records);
  },

  onBtn_Left: function (btn) {
    var me = this;

    var isThare = false;

    const selectStore = me.getViewModel().getStore('gridStoreSelect');

    selectStore.each(function (record) {
      if (record.get('DELETE')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.')
      );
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

    const selectStore = me.getViewModel().getStore('gridStoreSelect');

    if (selectStore.getCount() == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상이 없습니다.')
      );
      return;
    }

    var records = [];
    selectStore.each(function (record) {
      records.push(record);
    });

    selectStore.remove(records);
  },

  onBtn_Apply: function (btn) {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreSelect');

    if (me.rWinApplyFlag) {
      Ext.MessageBox.show({
        title: replaceLocale('적용'),
        msg: replaceLocale('선택한 거래처를 적용하시겠습니까?'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (msg) {
          if (msg == 'yes') {
            me.pCtrl.onSetMultiCustomer(me.pLocation, store);
            me.getView().close();
          }
        },
      });
    } else {
      me.pCtrl.onSetMultiCustomer(me.pLocation, store);
      me.getView().close();
    }
  },
});
