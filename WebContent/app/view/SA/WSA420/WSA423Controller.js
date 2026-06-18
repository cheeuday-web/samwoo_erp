/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 표준단가대비 제조원가
 * 파  일  명 : WSA423Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 표준단가대비 제조원가 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA420.WSA423Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA423',

  rRecord: false,

  init: function () {
    this.control({
      WSA423: {},
      'WSA423 grid': {
        // cellclick: 'onCellClick',
        select: 'onSelect',
      },
      'WSA423 button': {
        click: this.onBtn_Click,
      },
      'WSA423 textfield': {
        keyup: this.onKeyUp,
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        hide: this.onMenu_Hide, // 메뉴 닫힐 때 처리
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
    });
  },

  onView: function () {
    var me = this;

    const grid = me.getView().down('#grid_Material');
    const store = me.getViewModel().getStore('storeMaterialItem');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        TARGET_DATE: Ext.util.Format.date(
          me.getView().down('#df_year').getValue(),
          'Ym'
        ),
        MAT_GBN: me.getView().down('#cbf_MAT_GBN').getValue()
          ? me.getView().down('#cbf_MAT_GBN').getValue()
          : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        MATERIAL_CODE: me.getView().down('#SearchMaterialCode').getValue(),
        MATERIAL_NAME: me.getView().down('#SearchMaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#SearchMaterialSpec').getValue(),
        SPRICE_NCF_FLAG: me.getView().down('#cbf_SPRICE_NCF').getValue()
          ? '1'
          : '0',
        SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          const findRecord = store.findRecord(
            'MATERIAL_CODE',
            me.rRecord ? me.rRecord.get('MATERIAL_CODE') : '',
            0,
            false,
            false,
            true
          );
          if (findRecord) {
            grid.setFocused(findRecord);
            grid.setSelection(findRecord);
          } else {
            me.getViewModel().getStore('storeMaterialItemSub1').removeAll();
            me.getViewModel().getStore('storeMaterialItemSub2').removeAll();
            me.getViewModel().getStore('storeMaterialItemSub3').removeAll();
            me.getViewModel().getStore('storeMaterialItemPrice').removeAll();
          }

          // let items = [];
          // let fText = '';
          // function getColumnPath(column) {
          //   if (column.ownerCt && column.ownerCt.isGroupHeader) {
          //     if (fText !== column.ownerCt.initialConfig.text) {
          //       fText = column.ownerCt.initialConfig.text;

          //       let subItems = [];
          //       column.ownerCt.items.items.forEach((col) => {
          //         col.renderer = false;
          //         col.initialConfig.renderer = false;

          //         subItems.push(col.initialConfig);
          //       });

          //       column.ownerCt.initialConfig.columns = [];
          //       column.ownerCt.initialConfig.columns = subItems;
          //       items.push(column.ownerCt.initialConfig);
          //     }
          //   } else {
          //     items.push(column.initialConfig);
          //   }
          // }

          // grid.getColumns().forEach((column) => {
          //   getColumnPath(column);
          // });

          // grid.reconfigure(undefined, items);
        }
      },
    });
  },

  onViewOne: function (itemCode) {
    var me = this;

    const grid = me.getView().down('#grid_Material');
    const store = me.getViewModel().getStore('storeMaterialItem');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        TARGET_DATE: '',
        MAT_GBN: '',
        PLANT_CODE: '',
        MATERIAL_CODE: itemCode,
        MATERIAL_NAME: '',
        MATERIAL_SPEC: '',
        SPRICE_NCF_FLAG: '0',
        SEARCH_NAME: '',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            Ext.Msg.alert(
              replaceLocale(TITLE_INFO),
              replaceLocale('데이터가 없습니다.')
            );
            return;
          }

          me.rRecord = store.getAt(0);
          me.onViewDetail(me.rRecord);
          me.onViewDetailPrice(me.rRecord);
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    const store = me.getViewModel().getStore('storeMaterialItem');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_CHECK_STORE)
      );
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA423_01_IUD',
      params: {
        ITEM_VO: Ext.encode(me.onItemsSPRICE_NCF(store)),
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
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onItemsSPRICE_NCF: function (store) {
    var me = this;

    let items = [];

    store.each(function (record) {
      if (record.dirty) {
        record.set('FACTORY_CODE', gFactoryCode);
        items.push(record.data);
      }
    });

    return items;
  },

  onExcel: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_SELECT_COUNT_GRID)
      );
      return;
    }

    const url =
      Ext.manifest.api_url +
      '/com/SA/WSA420/jvWSA423_01_EXCEL' +
      '?FACTORY_CODE=' +
      gFactoryCode + //고시사이트
      '&ITEM_CODE=' +
      me.rRecord.get('MATERIAL_CODE');

    window.open(url, '_blank');
  },

  onViewDetail: function (record) {
    var me = this;

    me.onViewDetail1(record);
    me.onViewDetail2(record);
    me.onViewDetail3(record);

    Ext.defer(function () {
      me.onSetSum(record);
    }, 1500);
  },

  onViewDetail1: function (record) {
    var me = this;

    const store = me.getViewModel().getStore('storeMaterialItemSub1');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ITEM_CODE: record.get('MATERIAL_CODE'),
        SEARCH_GBN: '0',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onViewDetail2: function (record) {
    var me = this;

    const store = me.getViewModel().getStore('storeMaterialItemSub2');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ITEM_CODE: record.get('MATERIAL_CODE'),
        SEARCH_GBN: '1',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onViewDetail3: function (record) {
    var me = this;

    const store = me.getViewModel().getStore('storeMaterialItemSub3');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ITEM_CODE: record.get('MATERIAL_CODE'),
        SEARCH_GBN: '2',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetSum: function () {
    var me = this;

    const store1 = me.getViewModel().getStore('storeMaterialItemSub1');
    const store2 = me.getViewModel().getStore('storeMaterialItemSub2');
    const store3 = me.getViewModel().getStore('storeMaterialItemSub3');

    const sumTot =
      Number(store1.sum('AMOUNT')) +
      Number(store2.sum('LABOR_COST')) +
      Number(store3.sum('AMT'));
    me.getView()
      .down('#panelSum')
      .setTitle('총계 : ' + Ext.util.Format.number(sumTot, '#,##0.##'));
  },

  onViewDetailPrice: function (record) {
    var me = this;

    const store = me.getViewModel().getStore('storeMaterialItemPrice');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ITEM_CODE: record.get('MATERIAL_CODE'),
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSelect: function (rowModel, record) {
    var me = this;

    if (rowModel.view.ownerGrid.itemId == 'grid_Material') {
      me.rRecord = record;
      me.onViewDetail(record);
      me.onViewDetailPrice(record);
    }
  },

  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'MATERIAL_CODE') {
      me.rRecord = record;
      me.onViewDetail(record);
      me.onViewDetailPrice(record);
    }
  },

  onWidgetAttach: function (plugin, bodyComponent, record) {
    var me = this;

    const grid = me.getView().down('#grid_Material');
    grid.setSelection(record);

    var items = bodyComponent.down('panel').items.items;
    Ext.each(items, function (item, idx) {
      if (!item.getStore().isEmptyStore) {
        item.getStore().reload();
        return;
      }

      var store = Ext.create('Ext.data.Store', {
        autoLoad: true,
        fields: [
          { name: 'DELETE_FLAG', type: 'bool' }, // 비율
          { name: 'SUB_ASSY_FLAG', type: 'bool' }, // 비율
          { name: 'NEED_QUANTITY', type: 'number' }, // 소요량
          { name: 'UNIT_WEIGHT', type: 'number' }, // 처리수량(사용자가 입력한 수량)
          { name: 'INPUT_UPRICE', type: 'number' }, // 처리예정수량
          { name: 'AF_INPUT_UPRICE', type: 'number' }, // 실제처리예정수량
          { name: 'PRICE', type: 'number' }, // 가용재고
          { name: 'AMOUNT', type: 'number' }, // 가용재고
          { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi' }, // 가용재고
        ],
        proxy: {
          type: 'ajax',
          url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA423_02_LIST',
          extraParams: {
            FACTORY_CODE: gFactoryCode,
            ITEM_CODE: record.get('MATERIAL_CODE'),
            SEARCH_GBN: idx,
            USR_ID: window.sessionStorage.getItem('loginFlagUser'),
          },
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
        },
      });

      item.setStore(store);
    });
  },

  onConfirm: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_SELECT_COUNT_GRID)
      );
      return;
    }

    const store = me.getViewModel().getStore('storeMaterialItemSub1');

    me.rRecord.set('FACTORY_CODE', gFactoryCode);
    me.rRecord.set('AMOUNT', store.sum('AMOUNT'));
    me.rRecord.set('IUD', 'IU');
    me.rRecord.set('OPMAN_CODE', gUserId);

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('제조원가 검증처리 진행할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          Ext.MessageBox.prompt(
            replaceLocale('알림'),
            replaceLocale('검증 비고를 입력하세요.'),
            function (btn, text) {
              if (btn == 'ok') {
                if (text == '') {
                  Ext.Msg.alert(
                    replaceLocale('알림'),
                    replaceLocale('검증 비고를 입력하세요.')
                  );
                  return;
                }

                me.rRecord.set('SPRICE_REMARK', text);

                me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

                Ext.Ajax.request({
                  method: 'POST',
                  url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA423_01_IUD',
                  params: {
                    ITEM_VO2: Ext.encode(me.rRecord.data),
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
                    me.onView();
                  },
                  failure: function () {
                    me.getView().getEl().unmask();
                  },
                });
              }
            },
            this,
            false
          );
        }
      },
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
      case 'btn_ArrowLeft': {
        me.onArrowLeft(btn);
        break;
      }
      case 'btn_ArrowRight': {
        me.onArrowRight(btn);
        break;
      }
    }
  },

  onArrowLeft: function (btn) {
    var me = this;

    me.onSet_FinishDT_DATE('l');
  },

  onArrowRight: function (btn) {
    var me = this;

    me.onSet_FinishDT_DATE('r');
  },

  onSet_FinishDT_DATE: function (inr) {
    var me = this;

    var YEAR = me.getView().down('#df_year').getValue();
    if (inr == 'l') {
      YEAR.setMonth(YEAR.getMonth() - 1);
    } else if (inr == 'r') {
      YEAR.setMonth(YEAR.getMonth() + 1);
    }
    me.getView().down('#df_year').setValue(YEAR);
    me.onView();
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
        break;
      }
      case 'tf_Search': {
        if (event.getKey() == event.ENTER) {
          me.onView();
        }
        break;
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
        fromDate.setDate(fromDate.getDate());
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
      if (field.isFormField) {
        if (field.getValue()) {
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
      if (field.isFormField) {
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
      if (field.isFormField) {
        if (field.getValue()) {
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
      if (field.isFormField) {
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
    if (btn && !btn.ytype) return;
    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;
    var btn = menu.up('button');
    if (btn && !btn.ytype) return;

    if (
      item &&
      item.isXType &&
      (item.isXType('textfield') || item.isXType('datefield'))
    ) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onMenu_Hide: function (menu) {
    var me = this;
    me.rClickField = null;
  },

  onFocusEnter: function (field) {
    var me = this;
    var btn = field.up('button');
    if (btn && !btn.ytype) return;

    // 이미 포커스된 경우 중복 호출 방지
    if (me.rClickField && me.rClickField !== field) {
      me.rClickField.focus();
      return;
    }
  },
});
