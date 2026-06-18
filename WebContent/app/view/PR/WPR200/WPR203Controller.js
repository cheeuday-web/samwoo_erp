/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 사급자재현황
 * 파  일  명 : WPR203Controller
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 사급자재현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR203Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR203',

  rSelect: 0,
  rRecord: false,
  rOrderGubuns: '',

  init: function () {
    this.control({
      WPR203: {},
      'WPR203 #grid_Order': {
        // select: this.onSelect
      },
      'WPR203 button': {
        click: this.onBtn_Click,
      },
      'WPR203 textfield': {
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

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_Order');
    var store = me.getViewModel().getStore('gridStore_Order');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        SEARCH_NAME: me.getView().down('#txtSearch1').getValue(),
        CUSTOMER_NAME: me.getView().down('#txtSearch2').getValue(),
        CREATE_FLAG: me.getView().down('#ckCreateFlag').getValue() ? '1' : '0',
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

  // onBtn_Click: function (btn) {
  //     var me = this;

  //     switch (btn.itemId) {
  //         case 'btn_Apply': {
  //             me.onBtn_Menu_Click(btn); // 접수일 적용
  //             break;
  //         }
  //         case 'btn_Apply2': {
  //             me.onBtn_Menu_Click(btn); // 반출일 적용
  //             break;
  //         }
  //         case 'btn_Apply3': {
  //             me.onBtn_Menu_Click(btn); // 반입일 적용
  //             break;
  //         }
  //         case 'btn_Apply4': {
  //             me.onBtn_Menu_Click(btn); // 반입일 적용
  //             break;
  //         }
  //         case 'btn_Search': {
  //             me.onView_SearchField(btn); // 검색어로 조회
  //             break;
  //         }
  //         case 'btn_SearchReset': {
  //             me.onReset_SearchField(btn); // 검색어 초기화
  //             break;
  //         }
  //         case 'btn_OptionApply': {
  //             me.onView_OptionField(btn); // 선택사항 적용
  //             break;
  //         }
  //         case 'btn_OptionReset': {
  //             me.onReset_OptionField(btn); // 선택사항 초기화
  //             break;
  //         }
  //         case 'btn_Move_WSA311': {
  //             me.onBtn_Move_WSA311(btn); // 수주등록으로 이동
  //             break;
  //         }
  //     }
  // },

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

    if (me.rRecord.get('PRODPLAN_STATUS') == '02') {
      Ext.Msg.alert('알림', '이미 생산계획이 수립된 상태입니다.');
      return;
    }

    if (!me.rRecord.get('BOM_FLAG')) {
      Ext.Msg.alert(
        '알림',
        '선택한 제품에 표준BOM이 설정되지 않았습니다.<br>따라서 생산계획을 수립할 수 없습니다.<br>기준정보 > 표준BOM관리 > [표준BOM 등록]화면에서 표준BOM을 설정한 후 계획수립하세요.'
      );
      return;
    }

    var grid = me.getView().down('#grid_Work');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (!rec.get('START_WORK_DATE')) {
        onCellEditFocus2(i, 'START_WORK_DATE', grid);
        return;
      }

      if (!rec.get('END_WORK_DATE')) {
        onCellEditFocus2(i, 'END_WORK_DATE', grid);
        return;
      }

      if (rec.dirty) {
        rec.set('FACTORY_CODE', gFactoryCode);
        rec.set('PRODPLAN_DATE', '');
        rec.set('PRODPLAN_SEQ', 0);
        rec.set('EMPLOYEE_NO', gUserId);
        rec.set('IUD', !rec.get('IUD') ? 'IU' : rec.get('IUD'));
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        me.onView();
      },
      callback: function () {},
    });
  },

  onDelete: function () {
    var me = this;

    if (me.rRecord.get('PRODPLAN_STATUS') == '01') {
      Ext.Msg.alert('알림', '생산계획이 수립되지 않았습니다.');
      return;
    }

    if (me.rRecord.get('REQ_FLAG') == '1') {
      Ext.Msg.alert(
        '알림',
        '선택한 생산계획은 이미 자재출고가 요청된 상태입니다.'
      );
      return;
    }

    if (me.rRecord.get('PROD_FLAG') == '1') {
      Ext.Msg.alert(
        '알림',
        '선택한 생산계획은 이미 생산실적이 등록된 상태입니다.'
      );
      return;
    }

    var grid = me.getView().down('#grid_Work');
    var store = grid.getStore();

    Ext.MessageBox.show({
      title: '알림',
      msg: '선택건 생산계획을 삭제할까요?',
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

            rec.set('EMPLOYEE_NO', gUserId);
            rec.set('IUD', 'D');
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

    // var isThere = false;
    // var sCnt = 0;
    // for (var i=0; i<store.getCount(); i++) {
    // 	var rec = store.getAt(i);

    // 	if (rec.get('DELETE')) {
    // 		sCnt += 1;
    // 		isThere = true;
    // 	}
    // }

    // if (!isThere) {
    // 	Ext.Msg.alert('알림', '삭제 대상을 선택하세요.');
    // 	return;
    // }

    // Ext.MessageBox.show({
    // 	title:'알림',
    // 	msg: '선택한 ' + sCnt + '건의 공정계획을 삭제할까요?',
    // 	buttons: Ext.Msg.YESNO,
    // 	icon: Ext.MessageBox.WARNING,
    // 	buttonText:{
    // 		yes: '예(Y)',
    // 		no: '아니요(N)'
    // 	},
    // 	fn: function(btn){
    // 		if (btn == 'yes') {
    // 			for (var i=0; i<store.getCount(); i++) {
    // 				var rec = store.getAt(i);

    // 				if (rec.get('DELETE')) {
    // 					rec.set('EMPLOYEE_NO', gUserId);
    // 					rec.set('IUD', 'D');
    // 				}
    // 			}

    // 			store.sync({
    // 				success: function() {
    // 					showToast('알림', '삭제 하였습니다.');
    // 					me.onView();
    // 				},
    // 				callback: function() {
    // 				}
    // 			});
    // 		}
    // 	}
    // });
  },

  onRenderer_PLANT_CODE: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('storeCombo_Plant');
    if (value) {
      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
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
      me.onSet_BtnText(btn, '도착일', menu);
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

    me.onView();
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
        field.xtype == 'combobox' ||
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
        field.xtype == 'combobox' ||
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
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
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
