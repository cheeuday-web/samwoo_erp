Ext.define('iPlusERP.controller.CO.WCO300.FrmST106_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmST106_CT',

  rSelect: 0,
  rRecord: false,
  systemAuthFlag: false,

  init: function () {
    this.control({
      FrmST106: {
        boxready: 'onBoxReady',
      },
      'FrmST106 combo': {
        change: 'onChange',
      },
      'FrmST106 treepanel': {
        checkchange: this.onCheckChange,
      },
      'FrmST106 #grid_User': {
        cellclick: 'onCellclick_User',
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    me.getView().down('#combo_01').setValue('W0000');
  },

  onView: function () {
    var me = this;

    me.onGridView();
    //		me.onTreeView(gUserId);
  },

  onReg: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    var isThare = false;

    var treepanel = me.getView().down('treepanel');
    var store = treepanel.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('변경된 내역이 없습니다.')
      );
      return;
    }

    var arrayItems = [];
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.dirty) {
        isThare = true;

        if (record.get('depth') == 2) {
          for (var j = 0; j < 6; j++) {
            var rec = {
              EMPLOYEE_NO: record.get('EMPLOYEE_NO').trim(),
              MOCODE: record.get('MOCODE'),
              MYCODE: record.get('MYCODE'),
              CODE_GBN: '01',
              CODE_ID: pad(j + 1, 2),
              CODE_ID_TYPE: '00',
              USE_FLAG: record.get('DEFAULT_CHECK' + pad(j + 1, 2)),
              AUTH_FLAG: '0',
              OPMAN_CODE: gUserId,
              IUD: 'IU',
            };
            arrayItems.push(rec);
          }

          //					Ext.Ajax.request({
          //		    			url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST106_02_IUD',
          //		    			method: 'POST',
          ////		    			async: false,
          //		    			params: {
          //		    				data: Ext.util.JSON.encode(arrayItems)
          //		    			},
          //		    			success : function(response) {
          //
          //		    			},
          //		    			failure : function(){
          //		    				Ext.Msg.alert('알림', '기본기능 저장중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
          //		    				return;
          //		    			}
          //		    		});

          //					arrayItems = [];
          for (var j = 0; j < 5; j++) {
            var rec = {
              EMPLOYEE_NO: record.get('EMPLOYEE_NO').trim(),
              MOCODE: record.get('MOCODE'),
              MYCODE: record.get('MYCODE'),
              CODE_GBN: '02',
              CODE_ID: pad(j + 1, 2),
              CODE_ID_TYPE: '00',
              USE_FLAG: record.get('OPTION_CHECK' + pad(j + 1, 2)),
              AUTH_FLAG: '0',
              OPMAN_CODE: gUserId,
              IUD: 'IU',
            };
            arrayItems.push(rec);
          }
        }
      }
    }

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST106_02_IUD',
      method: 'POST',
      //			async: false,
      params: {
        data: Ext.util.JSON.encode(arrayItems),
      },
      success: function (response) {
        store.reload({
          callback: function (records, op, success) {
            if (success) {
              showToast(
                replaceLocale('알림'),
                replaceLocale('저장 하였습니다.')
              );
              treepanel.getRootNode().expand(true);
            }
          },
        });
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('기능 저장중에 문제가 발생하였습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
        return;
      },
    });
  },

  onSelect: function (combo, nValue, oValue) {
    var me = this;

    var grid = me.getView().down('grid');
    var sm = grid.getSelectionModel().getSelection()[0];

    me.onTreeView(sm.get('EMPLOYEE_NO').trim());
  },

  onCellclick_User: function (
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

    me.rRecord = record;

    me.onTreeView(me.rRecord.get('EMPLOYEE_NO').trim());
  },

  onGridView: function () {
    var me = this;

    const grid = me.getView().down('#grid_User');
    const store = me.getViewModel().getStore('gridStore_User');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        PLANT_CODE: me.getView().down('#cboPlant').getValue(),
        SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var findRecord = store.findRecord(
            'USR_ID',
            me.rRecord ? me.rRecord.data.USR_ID : ''
          );
          me.rSelect = findRecord ? store.indexOf(findRecord) : -1;
          grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);

          // me.onTreeView(me.rRecord.get('EMPLOYEE_NO').trim());
        }
      },
    });

    // var grid = me.getView().down('grid');
    // var store = this.getViewModel().getStore('gridStore_User');
    // store.load({
    //   params: {
    //     USR_CLS: me.getView().down('#cbo_Gubun').value,
    //     COMP_CD: me.getView().down('#cbo_Comp').value,
    //     USE_FLAG: me.getView().down('#cbo_UseFlag').value,
    //     MOL_CLS: me.getView().down('#cbo_MolCls').value,
    //     SEARCH_NAME: me.getView().down('#searchField').value,
    //   },
    //   callback: function (records, operation, success) {
    //     if (success) {
    //       if (records.length > 0) {
    //         grid.getSelectionModel().select(me.rSelect);

    //         if (me.rRecord) {
    //           me.onTreeView(me.rRecord.get('EMPLOYEE_NO').trim());
    //         }
    //       } else {
    //         me.rRecord = false;
    //       }
    //     }
    //   },
    // });
  },

  onTreeView: function (EMPLOYEE_NO) {
    var me = this;

    var treepanel = me.getView().down('treepanel');

    var store = Ext.create('Ext.data.TreeStore', {
      autoLoad: false,
      autoSync: false,
      fields: [
        { name: 'checked', type: 'bool' },
        { name: 'AUTH_FLAG', type: 'bool' },

        { name: 'DEFAULT_CHECK01', type: 'bool' },
        { name: 'DEFAULT_CHECK02', type: 'bool' },
        { name: 'DEFAULT_CHECK03', type: 'bool' },
        { name: 'DEFAULT_CHECK04', type: 'bool' },
        { name: 'DEFAULT_CHECK05', type: 'bool' },
        { name: 'DEFAULT_CHECK06', type: 'bool' },

        { name: 'OPTION_CHECK01', type: 'bool' },
        { name: 'OPTION_CHECK02', type: 'bool' },
        { name: 'OPTION_CHECK03', type: 'bool' },
        { name: 'OPTION_CHECK04', type: 'bool' },
        { name: 'OPTION_CHECK05', type: 'bool' },
      ],
      root: {
        id: me.getView().down('#combo_01').getValue(),
        text: me.getView().down('#combo_01').getDisplayValue(),
        expanded: true,
      },
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_IUD',
          read:
            Ext.manifest.api_url +
            '/com/GroupWare/W0115/jvFrmST106_02_LIST?USERID=' +
            EMPLOYEE_NO +
            '&MOCODE=' +
            me.getView().down('#combo_01').getValue(),
          update:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_IUD',
          destroy:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
      },
    });

    treepanel.setStore(store);
    treepanel.getRootNode().expand(true);
  },

  onKeyUp_Search: function (field, event) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onItemClick: function (grid, record, index, e) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;

    me.onTreeView(record.get('EMPLOYEE_NO').trim());
  },

  onChange: function (field, event, eOpts) {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    me.onTreeView(me.rRecord.get('EMPLOYEE_NO').trim());

    // var grid = field.up('grid');
    // var store = grid.getStore();
    // var value = field.getValue();

    // if (value == '') {
    //   me.filterStore(value, store);
    // } else if (value) {
    //   me.filterStore(value, store);
    // }
  },

  filterStore: function (value, store) {
    var me = this;

    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item.get('FULL_NAME').toLowerCase().indexOf(value.toLowerCase()) >
              -1
            );
          },
        }),
      ];
      store.filter(filters);
    }
  },

  onRenderer: function (value) {
    var me = this;

    var searchString = me.getView().down('#searchField').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>"
    );
  },

  onClearTriggerClick: function (field) {
    var me = this;

    var grid = field.up('grid');
    var store = grid.getStore();

    field.setValue();
    store.clearFilter();
    field.getTrigger('clear').hide();
  },

  onAllCheck: function (btn) {
    var me = this;

    var treepanel = btn.up('treepanel');
    var store = treepanel.getStore();

    store.each(function (record) {
      //    		if (Number(record.get('AUTH_CNT')) == 0) {
      //				return;
      //			}

      if (record.get('depth') == 2) {
        if (record.get('DEFAULT_CHECK01_FLAG') == '1') {
          record.set('DEFAULT_CHECK01', true);
        }

        if (record.get('DEFAULT_CHECK02_FLAG') == '1') {
          record.set('DEFAULT_CHECK02', true);
        }

        if (record.get('DEFAULT_CHECK03_FLAG') == '1') {
          record.set('DEFAULT_CHECK03', true);
        }

        if (record.get('DEFAULT_CHECK04_FLAG') == '1') {
          record.set('DEFAULT_CHECK04', true);
        }

        if (record.get('DEFAULT_CHECK05_FLAG') == '1') {
          record.set('DEFAULT_CHECK05', true);
        }

        if (record.get('DEFAULT_CHECK06_FLAG') == '1') {
          record.set('DEFAULT_CHECK06', true);
        }

        if (record.get('OPTION_CHECK01_FLAG') == '1') {
          record.set('OPTION_CHECK01', true);
        }

        if (record.get('OPTION_CHECK02_FLAG') == '1') {
          record.set('OPTION_CHECK02', true);
        }

        if (record.get('OPTION_CHECK03_FLAG') == '1') {
          record.set('OPTION_CHECK03', true);
        }

        if (record.get('OPTION_CHECK04_FLAG') == '1') {
          record.set('OPTION_CHECK04', true);
        }

        if (record.get('OPTION_CHECK05_FLAG') == '1') {
          record.set('OPTION_CHECK05', true);
        }
      }
    });
  },

  onAllNoCheck: function (btn) {
    var me = this;

    var treepanel = btn.up('treepanel');
    var store = treepanel.getStore();

    store.each(function (record) {
      //    		if (Number(record.get('AUTH_CNT')) == 0) {
      //				return;
      //			}

      if (record.get('depth') == 2) {
        if (record.get('DEFAULT_CHECK01_FLAG') == '1') {
          record.set('DEFAULT_CHECK01', false);
        }

        if (record.get('DEFAULT_CHECK02_FLAG') == '1') {
          record.set('DEFAULT_CHECK02', false);
        }

        if (record.get('DEFAULT_CHECK03_FLAG') == '1') {
          record.set('DEFAULT_CHECK03', false);
        }

        if (record.get('DEFAULT_CHECK04_FLAG') == '1') {
          record.set('DEFAULT_CHECK04', false);
        }

        if (record.get('DEFAULT_CHECK05_FLAG') == '1') {
          record.set('DEFAULT_CHECK05', false);
        }

        if (record.get('DEFAULT_CHECK06_FLAG') == '1') {
          record.set('DEFAULT_CHECK06', false);
        }

        if (record.get('OPTION_CHECK01_FLAG') == '1') {
          record.set('OPTION_CHECK01', false);
        }

        if (record.get('OPTION_CHECK02_FLAG') == '1') {
          record.set('OPTION_CHECK02', false);
        }

        if (record.get('OPTION_CHECK03_FLAG') == '1') {
          record.set('OPTION_CHECK03', false);
        }

        if (record.get('OPTION_CHECK04_FLAG') == '1') {
          record.set('OPTION_CHECK04', false);
        }

        if (record.get('OPTION_CHECK05_FLAG') == '1') {
          record.set('OPTION_CHECK05', false);
        }
      }
    });
  },

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var treepanel = checkcolumn.view;
    var store = treepanel.getStore();
    var record = store.getAt(rowIndex);

    treepanel.getSelectionModel().select(rowIndex);

    //		if (Number(record.get('AUTH_CNT')) == 0) {
    //			return false;
    //		}

    if (record.get(checkcolumn.dataIndex + '_FLAG') == '0') {
      return false;
    }

    if (record.get('depth') == 0 || record.get('depth') == 1) {
      return false;
    }
  },

  onHeaderCheckChange: function (column, checked, e, eOpts) {
    var me = this;

    var grid = column.up('treepanel');
    var store = grid.getStore();

    store.each(function (record) {
      record.set('AUTH_FLAG', false);

      if (record.get('depth') == 2 && Number(record.get('AUTH_CNT')) == 0) {
        record.set('AUTH_FLAG', checked);
      }
    });
  },

  onCheckChange: function (node, checked, e, eOpts) {
    var me = this;

    for (var i = 0; i < 6; i++) {
      if (node.get('depth') == 2) {
        if (node.get('DEFAULT_CHECK' + pad(i + 1, 2) + '_FLAG') == '1') {
          node.set('DEFAULT_CHECK' + pad(i + 1, 2), checked);
        }

        if (node.get('OPTION_CHECK' + pad(i + 1, 2) + '_FLAG') == '1') {
          node.set('OPTION_CHECK' + pad(i + 1, 2), checked);
        }
      }
    }
  },

  onBtn_CopyAuth: function (btn) {
    var me = this;

    var isThare = false;

    var grid = me.getView().down('grid');
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get('SELECT')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('권한을 부여할 사용자을 선택하세요.')
      );
      return;
    }

    const win = Ext.create('iPlusERP.view.common.window.AddUsers');

    win.getController().pCtrl = me;
    win.getController().pLocation = grid;
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
    win.setTitle(btn.text);
  },

  onSetSingleUser: function (grid, pRecord) {
    var me = this;

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(
        '해당 사용자의 권한을 선택하신 사용자에게 복사 하시겠습니까?'
      ),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 로딩중..'));

          var arrayItems = [];

          var store = grid.getStore();
          store.each(function (record) {
            if (record.get('SELECT')) {
              var myObj = {
                EMPLOYEE_NO: record.get('EMPLOYEE_NO'), // 권한복사대상
                EMPLOYEE_NO2: pRecord.get('EMPLOYEE_NO'), // 권한복사할사용자
                OPMAN_CODE: gUserId,
                IUD: 'IU',
              };
              arrayItems.push(myObj);
            }
          });

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/W0115/jvFrmST106_COPY_AUTH_USER',
            method: 'POST',
            params: {
              data: Ext.util.JSON.encode(arrayItems),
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

              showToast(
                replaceLocale('알림'),
                replaceLocale(
                  '선택하신 사용자에게 새로운 권한이 부여 되었습니다.'
                )
              );

              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale('사용자 권한 복사중에 문제가 발생하였습니다.') +
                  '<br><br>' +
                  replaceLocale(
                    '계속 문제가 발생할 경우 관리자에게 문의하세요.'
                  )
              );
              return;
            },
          });
        }
      },
    });
  },

  // onSetAddrMan: function (grid, cName, empCode, empName) {
  //   var me = this;

  //   var arrayItems = [];

  //   var store = grid.getStore();
  //   store.each(function (record) {
  //     if (record.get('SELECT')) {
  //       var myObj = {
  //         EMPLOYEE_NO: record.get('EMPLOYEE_NO'), // 권한복사대상
  //         EMPLOYEE_NO2: empCode, // 권한복사할사용자
  //         OPMAN_CODE: gUserId,
  //         IUD: 'IU',
  //       };
  //       arrayItems.push(myObj);
  //     }
  //   });

  //   Ext.Ajax.request({
  //     url:
  //       Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST106_COPY_AUTH_USER',
  //     method: 'POST',
  //     params: {
  //       data: Ext.util.JSON.encode(arrayItems),
  //     },
  //     success: function (response) {
  //       showToast(
  //         replaceLocale('알림'),
  //         replaceLocale('선택하신 사용자에게 새로운 권한이 부여 되었습니다.')
  //       );
  //       me.onView();
  //     },
  //     failure: function () {
  //       Ext.Msg.alert(
  //         replaceLocale('알림'),
  //         replaceLocale('사용자 권한 복사중에 문제가 발생하였습니다.') +
  //           '<br><br>' +
  //           replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
  //       );
  //       return;
  //     },
  //   });
  // },
});
