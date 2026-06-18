Ext.define('iPlusERP.view.common.window.ApproveSettingWindowController', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.ApproveSettingWindow',

  pCtrl: false,
  pStore: false,
  pStoreRef: false,

  rRecord: false,
  rAppNo: 1,

  rEaBusNo: false,

  init: function () {
    this.control({
      ApproveSettingWindow: {
        boxready: 'onBoxReady',
      },
      'ApproveSettingWindow #gridEmp': {
        afterrender: function (grid) {
          grid.getView().el.on(
            'change',
            function (e, t) {
              if (t.className === 'group-checkbox') {
                var groupValue = t.getAttribute('data-group');
                var checked = t.checked;
                var store = grid.getStore();
                var group = store.getGroups().findBy(function (g) {
                  return g.getGroupKey() === groupValue;
                });
                if (group) {
                  group.items.forEach(function (record) {
                    record.set('SELECT', checked);
                  });
                }
              }
            },
            null,
            { delegate: '.group-checkbox', capture: true }
          );
        },
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    // if (me.pStore) {
    // 	me.onSetAppLines();
    // }

    // if (me.pStoreRef) {
    // 	me.onSetAppLinesRef();
    // }
  },

  onSetLayout: function (gbnCode) {
    var me = this;

    me.rEaBusNo = gbnCode;

    if (me.rEaBusNo == '001') {
    } else if (me.rEaBusNo == '008') {
      me.getView().down('#btnDis').setHidden(true);
      me.getView().down('#btnRef').setText(replaceLocale('수신 >'));

      me.getView().down('#empty_User2').setHidden(true);
      me.getView().down('#empty_User3').setFlex(1);
      me.getView().down('#empty_User3').setTitle(replaceLocale('수신'));
    }

    if (me.pStore) {
      if (me.pStore.getCount() == 0) {
        for (var i = 0; i < 10; i++) {
          let emptyStore = Ext.getStore(
            'gridStore_User2_' + String(i + 1) + '_' + me.rEaBusNo
          );
          if (emptyStore) {
            emptyStore.removeAll();
          }
        }
      }

      me.onSetAppLines();
    }

    if (me.pStoreRef) {
      me.onSetAppLinesRef();
    }

    me.onViewLine();
  },

  onViewLine: function () {
    var me = this;

    const store = me.getViewModel().getStore('cboStore_Line');
    store.load({
      params: {
        EABUS_NO: me.rEaBusNo,
        EMPLOYEE_NO: window.sessionStorage.getItem('loginFlagUser'),
      },
    });
  },

  onSetAppLines: function () {
    var me = this;

    const emptyStore = me.getViewModel().getStore('emptyStore_User');

    let items = [];
    me.pStore.each(function (record) {
      me.rAppNo = me.rAppNo + 1;

      items.push(record.copy(null));
    });

    emptyStore.add(items);
  },

  onSetAppLinesRef: function () {
    var me = this;

    const emptyStore = me.getViewModel().getStore('emptyStore_User3');

    let items = [];
    me.pStoreRef.each(function (record) {
      items.push(record.copy(null));
    });

    emptyStore.add(items);
  },

  onGetLine: function () {
    var me = this;

    const store = me.getViewModel().getStore('cboStore_Line');
    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
        EABUS_NO: me.rEaBusNo,
        LINE_SEQ: '',
        LINE_NAME: '',
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          let lineSeq = '';
          store.each(function (record, idx) {
            if (idx > 0) {
              if (record.get('LINE_SEQ') == lineSeq) {
                store.remove(record);
              }
            }
            lineSeq = record.get('LINE_SEQ');
          });
        }
      },
    });
  },

  onItemdblClick: function (dv, record, item, index, e) {
    var me = this;

    var isThere = false;

    const emptyStore = me.getViewModel().getStore('emptyStore_User');
    if (emptyStore.getCount() == 8) {
      showToast(TITLE_INFO, replaceLocale('결재선의 결재자는 최대 8명입니다.'));
      return;
    }

    if (record.get('EMPLOYEE_NO').trim() == gUserId) {
      showToast(TITLE_INFO, replaceLocale('자신은 포함할 수 없습니다.'));
      return;
    }

    emptyStore.each(function (rec, index) {
      const findRecord = emptyStore.findRecord(
        'EMPLOYEE_NO',
        record.get('EMPLOYEE_NO'),
        0,
        false,
        false,
        true
      );
      if (findRecord) {
        isThere = true;
        return;
      }
    });

    const emptyStore3 = me.getViewModel().getStore('emptyStore_User3');
    emptyStore3.each(function (rec, index) {
      const findRecord = emptyStore.findRecord(
        'EMPLOYEE_NO',
        record.get('EMPLOYEE_NO'),
        0,
        false,
        false,
        true
      );
      if (findRecord) {
        isThere = true;
        return;
      }
    });

    if (isThere) {
      showToast(
        TITLE_INFO,
        replaceLocale('이미 포함된 결재자는 중복으로 설정할 수 없습니다.')
      );
      return;
    }

    me.rAppNo += 1;

    let cRecord = {
      APP_NO: me.rAppNo,
      APP_GBN: '01',
      DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
      EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
      BASE_NAME: record.get('BASE_NAME'),
      LEVEL_NAME: record.get('LEVEL_NAME'),
    };
    emptyStore.add(cRecord);

    me.onSetAppNo();
  },

  // 결재버튼
  onSetApp: function () {
    var me = this;

    let isThere = false;
    let isSelf = false; // 자신체크
    let isOverlap = false;

    let records = [];

    const emptyStore = me.getViewModel().getStore('emptyStore_User');
    const emptyStoreRef = me.getViewModel().getStore('emptyStore_User3');

    const store = me.getViewModel().getStore('gridStore_User');
    store.each(function (record) {
      if (record.get('SELECT')) {
        isThere = true;

        let isChkThere = false;

        if (me.rEaBusNo !== '004' && me.rEaBusNo !== '031') {
          if (record.get('EMPLOYEE_NO').trim() == gUserId) {
            isChkThere = true;
            isOverlap = true;
            isSelf = true;
          }

          if (emptyStoreRef) {
            const findRecordRef = emptyStoreRef.findRecord(
              'EMPLOYEE_NO',
              record.get('EMPLOYEE_NO').trim(),
              0,
              false,
              false,
              true
            );
            if (findRecordRef) {
              isChkThere = true;
              isOverlap = true;
            }
          }
        }

        let findRecord = emptyStore.findRecord(
          'EMPLOYEE_NO',
          record.get('EMPLOYEE_NO').trim(),
          false,
          false,
          true
        );
        if (findRecord) {
          isChkThere = true;
          isOverlap = true;
        }

        for (var i = 0; i < emptyStore.getCount(); i++) {
          var rec = emptyStore.getAt(i);

          let emptyStore2 = Ext.getStore(
            'gridStore_User2_' + rec.get('STORE_ID')
          );
          if (emptyStore2) {
            const findRecord = emptyStore2.findRecord(
              'EMPLOYEE_NO',
              record.get('EMPLOYEE_NO').trim(),
              0,
              false,
              false,
              true
            );
            if (findRecord) {
              isChkThere = true;
              isOverlap = true;
            }
          }
        }

        if (!isChkThere) {
          let cRecord = {
            APP_GBN: '01',
            DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
            EMPLOYEE_NO: record.get('EMPLOYEE_NO').trim(),
            BASE_NAME: record.get('BASE_NAME'),
            LEVEL_NAME: record.get('LEVEL_NAME'),
          };
          records.push(cRecord);
        }
      }
    });

    if (!isThere) {
      showToast(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
      return;
    }

    if (isSelf || isOverlap) {
      showToast(
        TITLE_INFO,
        replaceLocale(
          '결재자가 자신이거나 이미 포함된 결재자는 설정할 수 없습니다.'
        )
      );
    }

    emptyStore.add(records);

    let isThere2 = false;
    emptyStore.each(function (record, idx) {
      record.set('APP_NO', idx + 1, { dirty: false });

      if (idx > 7) {
        isThere2 = true;
        emptyStore.remove(record);
      }
    });

    if (isThere2) {
      showToast(TITLE_INFO, '결재선의 결재자는 최대 8명입니다.');
    }

    if (records.length > 0) {
      me.rAppNo = me.rAppNo + 1;

      store.each(function (record) {
        if (record.get('SELECT')) {
          record.set('SELECT', false);
        }
      });
    }
  },

  // 합의버튼
  onSetDiscussion: function () {
    var me = this;

    let isThere = false;
    let isOverlap = false;
    let isSelf = false;

    const userStore = me.getViewModel().getStore('gridStore_User');
    const emptyStore = me.getViewModel().getStore('emptyStore_User');
    const emptyStore3 = me.getViewModel().getStore('emptyStore_User3');

    // 유효한 사용자들을 저장할 배열
    let validUsers = [];

    // 선택된 사용자가 있는지 확인
    userStore.each(function (record) {
      if (record.get('SELECT')) {
        isThere = true;

        let isCurrentUserInvalid = false;

        // eaBusNo가 031, 004가 아닌 경우에만 자신, 결재자, 참조자 중복 체크 수행
        if (me.rEaBusNo !== '004' && me.rEaBusNo !== '031') {
          // 자신인지 확인
          if (record.get('EMPLOYEE_NO').trim() == gUserId) {
            isSelf = true;
            isOverlap = true;
            isCurrentUserInvalid = true;
          }

          // 참조자에서 중복 체크
          if (emptyStore3) {
            const findRecordRef = emptyStore3.findRecord(
              'EMPLOYEE_NO',
              record.get('EMPLOYEE_NO').trim(),
              0,
              false,
              false,
              true
            );
            if (findRecordRef) {
              isOverlap = true;
              isCurrentUserInvalid = true;
            }
          }
        }

        // 결재자에서 중복 체크
        const findRecord = emptyStore.findRecord(
          'EMPLOYEE_NO',
          record.get('EMPLOYEE_NO').trim(),
          0,
          false,
          false,
          true
        );
        if (findRecord) {
          isOverlap = true;
          isCurrentUserInvalid = true;
        }

        // 모든 합의자에서 중복 체크 (eaBusNo와 관계없이 항상 체크)
        for (var i = 0; i < emptyStore.getCount(); i++) {
          var rec = emptyStore.getAt(i);

          let emptyStore2 = Ext.getStore(
            'gridStore_User2_' + rec.get('STORE_ID')
          );
          if (emptyStore2) {
            const findRecord = emptyStore2.findRecord(
              'EMPLOYEE_NO',
              record.get('EMPLOYEE_NO').trim(),
              0,
              false,
              false,
              true
            );
            if (findRecord) {
              isOverlap = true;
              isCurrentUserInvalid = true;
            }
          }
        }

        // 현재 선택된 사용자들 간의 중복 체크 (eaBusNo와 관계없이 항상 체크)
        let isDuplicateInSelection = validUsers.some(function (validUser) {
          return (
            validUser.get('EMPLOYEE_NO').trim() ===
            record.get('EMPLOYEE_NO').trim()
          );
        });

        if (isDuplicateInSelection) {
          isOverlap = true;
          isCurrentUserInvalid = true;
        }

        // 유효한 사용자만 배열에 추가
        if (!isCurrentUserInvalid) {
          validUsers.push(record);
        }
      }
    });

    if (!isThere) {
      showToast(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
      return;
    }

    // 유효한 사용자가 없으면 합의 스토어 추가하지 않음
    if (validUsers.length === 0) {
      if (isOverlap || isSelf) {
        showToast(
          TITLE_INFO,
          replaceLocale(
            '결재자가 자신이거나 이미 포함된 결재자는 설정할 수 없습니다.'
          )
        );
      }

      // 선택 해제
      userStore.each(function (record) {
        if (record.get('SELECT')) {
          record.set('SELECT', false);
        }
      });

      return;
    }

    const grid = me.getView().down('#empty_User');

    me.rAppNo = me.rAppNo + 1;

    let cRecord = {
      STORE_ID: String(me.rAppNo) + '_' + me.rEaBusNo,
      APP_NO: me.rAppNo,
      APP_GBN: '03',
      DEPARTMENT_CODE: 'DCS',
      EMPLOYEE_NO: 'DCS',
      BASE_NAME: '합의',
      LEVEL_NAME: '',
    };
    emptyStore.add(cRecord);

    // 유효한 사용자들을 합의자 스토어에 추가
    let discussionStore = Ext.getStore(
      'gridStore_User2_' + String(me.rAppNo) + '_' + me.rEaBusNo
    );
    if (!discussionStore) {
      discussionStore = Ext.create('Ext.data.Store', {
        storeId: 'gridStore_User2_' + String(me.rAppNo) + '_' + me.rEaBusNo,
      });
    }

    let discussionRecords = [];
    validUsers.forEach(function (record) {
      let cRecord = {
        APP_GBN: '03',
        APP_NO: me.rAppNo,
        DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
        EMPLOYEE_NO: record.get('EMPLOYEE_NO').trim(),
        BASE_NAME: record.get('BASE_NAME'),
        LEVEL_NAME: record.get('LEVEL_NAME'),
      };
      discussionRecords.push(cRecord);
    });

    discussionStore.add(discussionRecords);

    // 합의 레코드의 BASE_NAME 업데이트
    let userNames = validUsers.map(function (record) {
      return record.get('BASE_NAME');
    });
    cRecord = emptyStore.getAt(emptyStore.getCount() - 1);
    cRecord.set('BASE_NAME', userNames.join(','), { dirty: false });

    // 중복 경고 메시지 (유효한 사용자가 있더라도 일부 중복이 있었다면 표시)
    if (isOverlap || isSelf) {
      showToast(
        TITLE_INFO,
        replaceLocale(
          '일부 결재자가 자신이거나 이미 포함된 결재자는 제외되었습니다.'
        )
      );
    }

    // 선택 해제
    userStore.each(function (record) {
      if (record.get('SELECT')) {
        record.set('SELECT', false);
      }
    });

    me.onSetAppNo();
  },

  onSetAppNo: function () {
    var me = this;

    const store = me.getViewModel().getStore('emptyStore_User');
    store.each(function (record, idx) {
      record.set('APP_NO', idx + 1, { dirty: false });

      let cStore = Ext.getStore('gridStore_User2_' + record.get('STORE_ID'));
      if (cStore) {
        cStore.each(function (cRecord) {
          cRecord.set('APP_NO', record.get('APP_NO'), { dirty: false });
        });

        // const grid = me.getView().down('#empty_User2');
        // grid.setTitle(me.rRecord.get('APP_GBN') == '02' ? me.rRecord.get('APP_NO') + '번 합의' : '합의');
      }
    });

    const grid = me.getView().down('#empty_User');
    me.rRecord = grid.getSelection()[0];
    if (me.rRecord) {
      if (me.rRecord.get('APP_GBN') == '02') {
        me.getView()
          .down('#empty_User2')
          .setTitle(me.rRecord.get('APP_NO') + '번 협의');
      } else if (me.rRecord.get('APP_GBN') == '03') {
        me.getView()
          .down('#empty_User2')
          .setTitle(me.rRecord.get('APP_NO') + '번 합의');
      } else {
        me.getView().down('#empty_User2').setTitle('결재');
      }
    }
  },

  onSelect_User: function (rowModel, record, index, eOpts) {
    var me = this;

    me.rRecord = record;

    if (me.rRecord.get('APP_GBN') == '01') {
      me.getView().down('#empty_User2').setSelection(null);
      me.getView().down('#empty_User2').setStore(null);
      me.getView().down('#empty_User2').setTitle('결재');
      return;
    }

    me.onView_User2();
  },

  onView_User2: function () {
    var me = this;

    const emptyStore = me.getViewModel().getStore('emptyStore_User');
    const emptyStoreRef = me.getViewModel().getStore('emptyStore_User3');

    const grid = me.getView().down('#empty_User2');
    const userStore = me.getViewModel().getStore('gridStore_User');
    let store = Ext.getStore(
      'gridStore_User2_' + String(me.rRecord.get('STORE_ID'))
    );

    if (!store) {
      store = Ext.create('Ext.data.Store', {
        storeId: 'gridStore_User2_' + me.rRecord.get('STORE_ID'),
      });
    }

    let isOverlap = false;
    let isSelf = false;
    let records = [];
    userStore.each(function (record) {
      if (record.get('SELECT')) {
        let isChkThere = false;

        if (me.rEaBusNo !== '004' && me.rEaBusNo !== '031') {
          if (record.get('EMPLOYEE_NO').trim() == gUserId) {
            isChkThere = true;
            isOverlap = true;
            isSelf = true;
          }
        }

        // 결재자에서 중복 체크
        const findRecord = emptyStore.findRecord(
          'EMPLOYEE_NO',
          record.get('EMPLOYEE_NO').trim(),
          0,
          false,
          false,
          true
        );
        if (findRecord) {
          isChkThere = true;
          isOverlap = true;
        }

        // 합의자에서 중복 체크
        for (var i = 0; i < emptyStore.getCount(); i++) {
          var rec = emptyStore.getAt(i);

          if (me.rRecord.get('STORE_ID') != rec.get('STORE_ID')) {
            let emptyStore2 = Ext.getStore(
              'gridStore_User2_' + rec.get('STORE_ID')
            );
            if (emptyStore2) {
              const findRecord = emptyStore2.findRecord(
                'EMPLOYEE_NO',
                record.get('EMPLOYEE_NO').trim(),
                0,
                false,
                false,
                true
              );
              if (findRecord) {
                isChkThere = true;
                isOverlap = true;
              }
            }
          }
        }

        // 참조자에서 중복 체크
        const findRecordRef = emptyStoreRef.findRecord(
          'EMPLOYEE_NO',
          record.get('EMPLOYEE_NO').trim(),
          0,
          false,
          false,
          true
        );
        if (findRecordRef) {
          isChkThere = true;
          isOverlap = true;
        }

        if (!isChkThere) {
          const findUser = store.findRecord(
            'EMPLOYEE_NO',
            record.get('EMPLOYEE_NO').trim(),
            0,
            false,
            false,
            true
          );
          if (!findUser) {
            let cRecord = {
              APP_GBN: me.rRecord.get('APP_GBN'),
              DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
              EMPLOYEE_NO: record.get('EMPLOYEE_NO').trim(),
              BASE_NAME: record.get('BASE_NAME'),
              LEVEL_NAME: record.get('LEVEL_NAME'),
              FIX_FLAG: record.get('FIX_FLAG'),
            };
            records.push(cRecord);
          }
        }
      }
    });

    store.add(records);

    if (isSelf || isOverlap) {
      showToast(
        TITLE_INFO,
        replaceLocale(
          '결재자가 자신이거나 이미 포함된 결재자는 설정할 수 없습니다.'
        )
      );
    }

    userStore.each(function (record) {
      if (record.get('SELECT')) {
        record.set('SELECT', false);
      }
    });

    if (store.getCount() == 0) {
      emptyStore.remove(me.rRecord);
      me.rRecord = false;
      return;
    }

    let recordUsers = [];
    store.each(function (record) {
      recordUsers.push(record.get('BASE_NAME'));
      record.set('APP_NO', me.rRecord.get('APP_NO'), { dirty: false });
      // record.commit();
    });

    if (
      me.rRecord.get('APP_GBN') == '02' ||
      me.rRecord.get('APP_GBN') == '03'
    ) {
      me.rRecord.set('BASE_NAME', recordUsers.toString(), { dirty: false });
      // me.rRecord.commit();
    }

    grid.setSelection(null);
    grid.setStore(store);
    if (me.rRecord.get('APP_GBN') == '02') {
      grid.setTitle(me.rRecord.get('APP_NO') + '번 협의');
    } else if (me.rRecord.get('APP_GBN') == '03') {
      grid.setTitle(me.rRecord.get('APP_NO') + '번 합의');
    } else {
      grid.setTitle('합의');
    }
  },

  onKeyUp_Search: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      const grid = field.up('grid');
      me.filterStore(grid, field.getValue());
    }
  },

  filterStore: function (grid, value) {
    var me = this;

    var store = grid.getStore();
    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item
                .get('LEVEL_NAME')
                .toLowerCase()
                .indexOf(value.toLowerCase()) > -1 ||
              item.get('BASE_NAME').toLowerCase().indexOf(value.toLowerCase()) >
                -1 ||
              item
                .get('DEPARTMENT_NAME')
                .toLowerCase()
                .indexOf(value.toLowerCase()) > -1
            );
          },
        }),
      ];
      store.filter(filters);
    }
  },

  onRenderer_BaseName: function (value, meta, record) {
    var me = this;

    value = record.get('LEVEL_NAME') + ' ' + value;

    let searchString = me.getView().down('#tf_Search').getValue();
    if (searchString.length > 0) {
      value = value.replace(
        new RegExp('(' + searchString + ')', 'gi'),
        "<span style='color:red;'><b>$1</b></span>"
      );
    }

    return value;
  },

  onSetRef: function () {
    var me = this;

    let isThere = false;
    const userStore = me.getViewModel().getStore('gridStore_User');
    const emptyStore1 = me.getViewModel().getStore('emptyStore_User');
    const emptyStoreRef = me.getViewModel().getStore('emptyStore_User3');

    let isOverlap = false;
    let isSelf = false; // 자신체크
    let items = [];
    userStore.each(function (record) {
      if (record.get('SELECT')) {
        isThere = true;

        let isChkThere = false;

        if (record.get('EMPLOYEE_NO').trim() == gUserId) {
          isChkThere = true;
          isOverlap = true;
          isSelf = true;
        }

        let findRecord = emptyStore1.findRecord(
          'EMPLOYEE_NO',
          record.get('EMPLOYEE_NO').trim(),
          false,
          false,
          true
        );
        if (findRecord) {
          isChkThere = true;
          isOverlap = true;
        }

        for (var i = 0; i < emptyStore1.getCount(); i++) {
          var rec = emptyStore1.getAt(i);

          let emptyStore2 = Ext.getStore(
            'gridStore_User2_' + rec.get('STORE_ID')
          );
          if (emptyStore2) {
            const findRecord = emptyStore2.findRecord(
              'EMPLOYEE_NO',
              record.get('EMPLOYEE_NO').trim(),
              0,
              false,
              false,
              true
            );
            if (findRecord) {
              isChkThere = true;
              isOverlap = true;
            }
          }
        }

        if (emptyStoreRef) {
          const findRecord = emptyStoreRef.findRecord(
            'EMPLOYEE_NO',
            record.get('EMPLOYEE_NO').trim(),
            0,
            false,
            false,
            true
          );
          if (findRecord) {
            isChkThere = true;
            isOverlap = true;
          }
        }

        if (!isChkThere) {
          let cRecord = {
            EMPLOYEE_NO: record.get('EMPLOYEE_NO').trim(),
            BASE_NAME: record.get('BASE_NAME').trim(),
            DEPARTMENT_CODE: record.get('DEPARTMENT_CODE').trim(),
            DEPARTMENT_NAME: record.get('DEPARTMENT_NAME').trim(),
            LEVEL_NAME: record.get('LEVEL_NAME').trim(),
            REFERENCER_VIEW_FLAG: '0',
            CONN_OFFICIAL_FLAG: '0',
          };
          items.push(cRecord);
        }
      }
    });

    if (!isThere) {
      showToast(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
      return;
    }

    emptyStoreRef.add(items);

    if (isSelf || isOverlap) {
      showToast(
        TITLE_INFO,
        replaceLocale(
          '결재자가 자신이거나 이미 포함된 결재자는 설정할 수 없습니다.'
        )
      );
    }

    if (items.length > 0) {
      userStore.each(function (record) {
        if (record.get('SELECT')) {
          record.set('SELECT', false);
        }
      });
    }
  },

  onApply: function () {
    var me = this;

    const emptyStore = me.getViewModel().getStore('emptyStore_User');
    const emptyStoreRef = me.getViewModel().getStore('emptyStore_User3');

    if (me.rEaBusNo == '001' || me.rEaBusNo == '004' || me.rEaBusNo == '031') {
      let isThere = false;
      emptyStore.each(function (record) {
        if (record.get('APP_GBN') == '01') {
          isThere = true;
        }
      });

      if (!isThere) {
        showToast(
          TITLE_INFO,
          replaceLocale('결재선의 결재자는 최소 1명이상이어야 합니다.')
        );
        return;
      }

      let lastRecord = emptyStore.getAt(emptyStore.getCount() - 1);
      if (
        lastRecord &&
        (lastRecord.get('APP_GBN') == '02' || lastRecord.get('APP_GBN') == '03')
      ) {
        showToast(
          TITLE_INFO,
          replaceLocale('최종 결재라인이 설정되지 않았습니다.') +
            '<br>' +
            replaceLocale('합의 또는 협의는 최종 결재자로 설정할 수 없습니다.')
        );
        return;
      }
    }

    emptyStore.each(function (pRecord) {
      if (pRecord.get('APP_GBN') == '03') {
        let cStore = Ext.getStore('gridStore_User2_' + pRecord.get('STORE_ID'));
        if (cStore) {
          cStore.each(function (record) {
            record.set('APP_NO', pRecord.get('APP_NO'), { dirty: false });
          });
        }
      }
    });

    me.pCtrl.onSetApp(emptyStore, emptyStoreRef);

    me.getView().close();
  },

  onDeleteApp: function (grid, rowIndex, colIndex) {
    var me = this;

    const store = grid.getStore();
    const record = store.getAt(rowIndex);

    if (record.get('APP_GBN') == '03') {
      let emptyStore = Ext.getStore(
        'gridStore_User2_' + record.get('STORE_ID')
      );
      if (emptyStore) {
        Ext.destroy(emptyStore);
      }
    }

    store.remove(record);

    me.rAppNo = 1;
    store.each(function (record, idx) {
      record.set('APP_NO', idx + 1, { dirty: false });

      me.rAppNo = me.rAppNo + 1;

      let emptyStore = Ext.getStore(
        'gridStore_User2_' + record.get('STORE_ID')
      );
      if (emptyStore) {
        record.set('STORE_ID', me.rAppNo + '_' + me.rEaBusNo, { dirty: false });

        let items = [];
        emptyStore.each(function (tempRecord) {
          let cRecord = tempRecord.copy(null);
          cRecord.set('APP_NO', record.get('APP_NO'));
          items.push(cRecord);
        });

        let storeCreate = Ext.create('Ext.data.Store', {
          storeId: 'gridStore_User2_' + record.get('STORE_ID'),
        });

        storeCreate.add(items);

        emptyStore.removeAll();
      }
    });

    grid.setSelection(store.getAt(0));

    me.onSetAppNo();
  },

  onDelete_User2: function (grid, rowIndex, colIndex) {
    var me = this;

    const store = grid.getStore();
    const record = store.getAt(rowIndex);
    store.remove(record);

    if (store.getCount() == 0) {
      const userGrid = me.getView().down('#empty_User');
      const userStore = userGrid.getStore();
      userStore.remove(me.rRecord);

      userStore.each(function (record, idx) {
        record.set('APP_NO', idx + 1, { dirty: false });
      });

      userGrid.setSelection(userStore.getAt(0));
      return;
    }

    let recordUsers = [];
    store.each(function (record) {
      recordUsers.push(record.get('BASE_NAME'));
    });

    me.rRecord.set('BASE_NAME', recordUsers.toString(), { dirty: false });
  },

  onDelete_User3: function (grid, rowIndex, colIndex) {
    var me = this;

    const store = grid.getStore();
    const record = store.getAt(rowIndex);
    store.remove(record);
  },

  onRender_REFERENCER_VIEW_FLAG: function (value, meta, record) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_AppGbn2');
    if (value) {
      if (value == '0') {
        meta.tdStyle = 'color:blue;';
      } else if (value == '1') {
        meta.tdStyle = 'color:red;';
      }

      if (record.get('DECIDE_FLAG') == '1') {
        meta.tdStyle += 'background-color:#eee;';
      }

      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  onRenderer_APP_GBN: function (value, meta, record) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_AppGbn');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        // if (value == '01') {
        // 	meta.tdStyle = 'background-color:blue;color:#fff;';
        // } else if (value == '03') {
        // 	meta.tdStyle = 'background-color:green;color:#fff;';
        // }

        meta.tdStyle = 'font-weight:bold;';

        return record.get('CODE_NAME');
      }
    }
  },

  onOpenLine: function () {
    var me = this;

    const store = me.getViewModel().getStore('emptyStore_User');

    if (store.getCount() == 0) {
      // 업무연락이 아닐경우만 결재선을 체크한다.
      if (me.rEaBusNo !== '008') {
        showToast(
          replaceLocale(TITLE_INFO),
          replaceLocale('결재선을 설정하세요.')
        );
        me.onOpenLineView();
        return;
      }
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('자주 쓰는 결재선으로 등록할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      fn: function (btn) {
        if (btn == 'yes') {
          Ext.MessageBox.prompt(
            replaceLocale(TITLE_INFO),
            replaceLocale('결재선명을 입력하세요.'),
            function (btn, text) {
              if (btn == 'ok') {
                if (text == '') {
                  Ext.Msg.alert(
                    replaceLocale(TITLE_INFO),
                    replaceLocale('결재선명을 입력하세요.')
                  );
                  return;
                }

                me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

                me.onSaveLine(text, store);
              }
            },
            this
          );
        } else {
          me.onOpenLineView();
        }
      },
    });
  },

  onSaveLine: function (text) {
    var me = this;

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA108_IUD',
      params: {
        TEA108VO: Ext.encode(me.onItemsTEA108(text)),
        TEA108DVO: Ext.encode(me.onItemsTEA108D()),
      },
      success: function (response) {
        me.getView().getEl().unmask();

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

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onOpenLineView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onItemsTEA108: function (text) {
    var me = this;

    let record = {
      EABUS_NO: me.rEaBusNo,
      LINE_SEQ: 0,
      LINE_NAME: text,
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    };

    return record;
  },

  onItemsTEA108D: function (text) {
    var me = this;

    let items = [];

    let j = 1,
      k = 1;

    const emptyStore_User = me.getViewModel().getStore('emptyStore_User');
    emptyStore_User.each(function (record) {
      items.push({
        EABUS_NO: me.rEaBusNo,
        EXE_SEQ: j,
        ORDER_SEQ: k,
        MULDEC_FLAG: '1',
        EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
        REFERENCER_VIEW_FLAG: '0',
        CONN_OFFICIAL_FLAG: '0',
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      });

      j = j + 1;
      k = k + 1;
    });

    for (var i = 0; i < emptyStore_User.getCount(); i++) {
      var record = emptyStore_User.getAt(i);

      if (record.get('APP_GBN') == '03') {
        let emptyStore = Ext.getStore(
          'gridStore_User2_' + record.get('STORE_ID')
        );

        if (emptyStore) {
          emptyStore.each(function (cRecord) {
            items.push({
              EABUS_NO: me.rEaBusNo,
              EXE_SEQ: j,
              ORDER_SEQ: cRecord.get('APP_NO'),
              MULDEC_FLAG: '4',
              EMPLOYEE_NO: cRecord.get('EMPLOYEE_NO'),
              DEPARTMENT_CODE: cRecord.get('DEPARTMENT_CODE'),
              REFERENCER_VIEW_FLAG: '0',
              CONN_OFFICIAL_FLAG: '0',
              OPMAN_CODE: gUserId,
              IUD: 'IU',
            });

            j = j + 1;
          });
        }
      }
    }

    const emptyStore_User3 = me.getViewModel().getStore('emptyStore_User3');
    emptyStore_User3.each(function (record) {
      items.push({
        EABUS_NO: me.rEaBusNo,
        EXE_SEQ: j,
        ORDER_SEQ: 0,
        MULDEC_FLAG: '2',
        EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
        DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
        REFERENCER_VIEW_FLAG: record.get('REFERENCER_VIEW_FLAG'),
        CONN_OFFICIAL_FLAG: record.get('CONN_OFFICIAL_FLAG'),
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      });

      j = j + 1;
    });

    return items;
  },

  onOpenLineView: function () {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('자주 쓰는 결재선'),
      width: 500,
      minHeight: 400,
      bodyPadding: 5,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'grid',
          title: replaceLocale('자주 쓰는 결재선 목록'),
          store: me.getViewModel().getStore('cboStore_Line'),
          ui: 'light',
          tools: [
            {
              xtype: 'deleteButton',
              text: replaceLocale('삭제'),
              ui: 'btnCls_other2',
            },
          ],
          listeners: {
            render: function () {
              const store = me.getViewModel().getStore('cboStore_Line');
              store.reload();
            },
          },
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('삭제'),
              dataIndex: 'DELETE',
            },
            {
              text: replaceLocale('결재선명'),
              flex: 1,
              dataIndex: 'CODE_NAME',
            },
          ],
        },
      ],
      buttons: [
        {
          text: '닫기',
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

  onSelect_Line: function (cbo) {
    var me = this;

    const store = me.getViewModel().getStore('emptyStoreLine');
    store.load({
      params: {
        EABUS_NO: me.rEaBusNo,
        LINE_SEQ: cbo.getValue(),
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            if (records[0].data.appUser) {
              me.onSetLineApp(records[0].data.appUser);
            }

            if (records[0].data.disUser) {
              me.onSetLineDis(records[0].data.disUser);
            }

            if (records[0].data.refUser) {
              me.onSetLineRef(records[0].data.refUser);
            }
          }
        }
      },
    });
  },

  onSetLineApp: function (items) {
    var me = this;

    me.rAppNo = 1;

    for (var i = 0; i < items.length; i++) {
      me.rAppNo = me.rAppNo + 1;

      items[i].APP_NO = items[i].APP_NO;
      items[i].BASE_NAME = items[i].APP_GBN == '01' ? items[i].BASE_NAME : '';

      let storeCreate = Ext.getStore(
        'gridStore_User2_' + me.rAppNo + '_' + me.rEaBusNo
      );
      if (!storeCreate) {
        storeCreate = Ext.create('Ext.data.Store', {
          storeId: 'gridStore_User2_' + me.rAppNo + '_' + me.rEaBusNo,
        });
      } else {
        storeCreate.removeAll();
      }
    }

    const emptyStore = me.getViewModel().getStore('emptyStore_User');
    emptyStore.removeAll();
    emptyStore.add(items);
  },

  onSetLineDis: function (items) {
    var me = this;

    for (var i = 0; i < items.length; i++) {
      let isThere = false;

      let storeCreate = Ext.getStore(
        'gridStore_User2_' + String(items[i].STORE_ID)
      );

      if (storeCreate) {
        let appRecord = {
          APP_NO: items[i].APP_NO,
          APP_GBN: items[i].APP_GBN,
          EMPLOYEE_NO: items[i].EMPLOYEE_NO,
          DEPARTMENT_CODE: items[i].DEPARTMENT_CODE,
          BASE_NAME: items[i].BASE_NAME,
          LEVEL_NAME: items[i].LEVEL_NAME,
          FIX_FLAG: items[i].FIX_FLAG,
        };

        storeCreate.add(appRecord);

        if (items[i].FIX_FLAG == '1') {
          isThere = true;
        }

        const findRecord = me
          .getViewModel()
          .getStore('emptyStore_User')
          .findRecord('APP_NO', Number(items[i].APP_NO));
        if (findRecord) {
          findRecord.set(
            'BASE_NAME',
            findRecord.get('BASE_NAME') == ''
              ? items[i].BASE_NAME
              : findRecord.get('BASE_NAME') + ',' + items[i].BASE_NAME,
            { dirty: false }
          );
          findRecord.set('FIX_FLAG', isThere ? '1' : '0', { dirty: false });
        }
      }
    }
  },

  onSetLineRef: function (items) {
    var me = this;

    const emptyStore = me.getViewModel().getStore('emptyStore_User3');
    emptyStore.removeAll();
    emptyStore.add(items);
  },
});
