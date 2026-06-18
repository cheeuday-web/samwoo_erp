Ext.define('iPlusERP.view.GW.WGW100.WGW101_01Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WGW101_01',

  init: function () {
    var me = this;

    this.control({
      WGW101_01: {},
    });

    // 페이지 로드 시 날짜 체크 및 리셋
    this.checkAndResetDailyTodo();
    // TODO Store 초기화 및 로드
    this.loadTodoFromLocalStorage();

    // 각 스토어의 로드 이벤트 리스너 등록
    me.setupStoreListeners();
  },

  // ========== 스토어 로드 리스너 설정 ==========
  setupStoreListeners: function () {
    var me = this;
    var vm = me.getViewModel();

    // 각 탭의 스토어에 load 이벤트 리스너 추가
    var stores = [
      { name: 'dashStore_01', tabIndex: 0 }, // 미결함
      { name: 'dashStore_04', tabIndex: 1 }, // 작성중
      { name: 'dashStore_05', tabIndex: 2 }, // 진행중
      { name: 'dashStore_06', tabIndex: 3 }, // 결재함
      { name: 'dashStore_07', tabIndex: 4 }, // 반송함
      { name: 'dashStore_08', tabIndex: 5 }, // 수신참조
      { name: 'dashStore_11', tabIndex: 6 }, // 보관함
    ];

    stores.forEach(function (storeInfo) {
      var store = vm.getStore(storeInfo.name);
      if (store) {
        store.on('load', function (s) {
          me.updateTabBadge(storeInfo.tabIndex, s);
        });
      }
    });
  },

  // ========== 탭 뱃지 업데이트 ==========
  updateTabBadge: function (tabIndex, store) {
    var me = this;
    var tabPanel = me.getView().down('tabpanel');

    if (!tabPanel) return;

    var tab = tabPanel.items.getAt(tabIndex);
    if (!tab) return;

    // ANSWER_CNT 필드가 있고 0보다 큰 레코드 개수 확인
    var commentCount = 0;
    store.each(function (record) {
      var answerCnt = record.get('NOT_VIEW_ANSWER_CNT');
      if (answerCnt && parseInt(answerCnt) > 0) {
        commentCount++;
      }
    });

    // 원래 타이틀 저장 (최초 1회만)
    if (!tab.originalTitle) {
      tab.originalTitle = tab.title;
    }

    // 탭 엘리먼트에서 기존 뱃지 제거
    var tabEl = tab.tab.el;
    if (tabEl) {
      var existingBadge = tabEl.down('.comment-badge-ribbon');
      if (existingBadge) {
        existingBadge.destroy();
      }
    }

    // 타이틀 복원
    tab.setTitle(tab.originalTitle);

    // 댓글이 있는 문서가 있으면 뱃지 추가
    if (commentCount > 0 && tabEl) {
      // 탭 렌더링 완료 후 뱃지 추가
      Ext.defer(function () {
        if (tabEl && tabEl.dom) {
          // 댓글 아이콘 뱃지 생성 - 왼쪽 상단 모서리에 작게 배치
          var badge = Ext.DomHelper.append(
            tabEl.dom,
            {
              tag: 'span',
              cls: 'comment-badge-ribbon',
              style:
                'position:absolute;top:0;left:0;background:#F44336;color:#fff;padding:2px;font-size:8px;font-weight:bold;width:12px;height:12px;line-height:8px;text-align:center;box-shadow:0 1px 2px rgba(0,0,0,0.3);z-index:10;border-radius:50%;display:flex;align-items:center;justify-content:center;',
              html: 'N',
            },
            true,
          );
        }
      }, 50);
    }
  },

  // ========== localStorage에서 TODO 로드 ==========
  loadTodoFromLocalStorage: function () {
    var me = this;
    var store = me.getViewModel().getStore('todoStore');

    if (!store) {
      console.error('todoStore를 찾을 수 없습니다.');
      return;
    }

    var savedData = localStorage.getItem('iPlusERP_TODO');
    if (savedData) {
      try {
        var todos = JSON.parse(savedData);

        // 오늘 날짜 체크
        var today = Ext.Date.format(getServerDateSync(), 'Ymd');
        var lastDate = localStorage.getItem('iPlusERP_TODO_LAST_DATE');

        // 오늘 날짜가 맞을 때만 로드
        if (lastDate === today && todos.length > 0) {
          // Store 초기화 후 데이터 로드
          store.removeAll();
          store.loadData(todos);
          //          console.log('TODO 로드 완료:', todos.length + '개');
        } else {
          //          console.log('날짜가 변경되었거나 데이터가 없습니다.');
          store.removeAll();
        }
      } catch (e) {
        console.error('TODO 데이터 로드 실패:', e);
        store.removeAll();
      }
    } else {
      // 저장된 데이터가 없으면 빈 배열로 초기화
      store.removeAll();
      //      console.log('저장된 TODO가 없습니다. 빈 리스트로 시작합니다.');
    }
  },

  onFullReload: function (btn) {
    var me = this;

    me.onReloadStore('dashStore_01'); // 미결함
    me.onReloadStore('dashStore_03'); // 신규결재의견
    me.onReloadStore('dashStore_04'); // 작성중
    me.onReloadStore('dashStore_05'); // 진행중
    me.onReloadStore('dashStore_06'); // 결재함
    me.onReloadStore('dashStore_07'); // 반송함
    me.onReloadStore('dashStore_08'); // 수신참조
    me.onReloadStore('dashStore_11'); // 보관함

    // TODO Store도 새로고침
    me.loadTodoFromLocalStorage();

    me.setupStoreListeners();

    // EastPanel 조회
    Ext.ComponentQuery.query('EastPanel')[0].getController().onView();
  },

  onReloadStore: function (storeName) {
    var me = this;

    const store = me.getViewModel().getStore(storeName);

    // 스토어와 탭 인덱스 매핑
    var storeTabMap = {
      dashStore_01: 0, // 미결함
      dashStore_04: 1, // 작성중
      dashStore_05: 2, // 진행중
      dashStore_06: 3, // 결재함
      dashStore_07: 4, // 반송함
      dashStore_08: 5, // 수신참조
    };

    // 리로드 후 뱃지 업데이트
    if (storeTabMap.hasOwnProperty(storeName)) {
      store.load({
        callback: function (records, operation, success) {
          if (success) {
            me.updateTabBadge(storeTabMap[storeName], store);
          }
        },
      });
    } else {
      store.reload();
    }
  },

  onViewApp_dv: function (dv, record, item, index, e) {
    var me = this;

    me.rSelectRecord = record;

    let win;
    try {
      if (me.rSelectRecord.get('EABUS_NO') == '001') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA101Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '008') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA108Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '004') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA104Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '031') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA131Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '005') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA105Window');
      }

      win.on('close', function () {
        me.onFullReload();
      });

      win.show();

      win.getController().onSet_EA_EXE_ID2(record);
    } catch (e) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('서비스 준비중..'),
      );
    }
  },

  onViewApp: function (view, rowIndex, colIndex, item, e, record, row) {
    var me = this;

    me.rSelectRecord = record;

    view.setSelection(record);

    let win;
    try {
      if (me.rSelectRecord.get('EABUS_NO') == '001') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA101Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '008') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA108Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '004') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA104Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '031') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA131Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '005') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA105Window');
      }

      win.on('close', function () {
        me.onFullReload();
      });

      win.show();

      win.getController().onSet_EA_EXE_ID2(record);
    } catch (e) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('서비스 준비중..'),
      );
    }
  },

  onWriteApp: function (view, rowIndex, colIndex, item, e, record, row) {
    var me = this;

    me.rSelectRecord = record;

    view.setSelection(record);

    var tabPanel = Ext.getCmp('ContentPanel');

    try {
      if (me.rSelectRecord.get('EABUS_NO') == '001') {
        onCreateTapMove(
          'FrmEA101',
          replaceLocale('기안서 작성'),
          'W0004',
          'W0128',
        );
      } else if (me.rSelectRecord.get('EABUS_NO') == '008') {
        onCreateTapMove(
          'FrmEA108',
          replaceLocale('업무연락 작성'),
          'W0004',
          'W0008',
        );
      } else if (me.rSelectRecord.get('EABUS_NO') == '004') {
        onCreateTapMove(
          'FrmEA104',
          replaceLocale('지출결의서 작성'),
          'W0004',
          'W0137',
        );
      } else if (me.rSelectRecord.get('EABUS_NO') == '031') {
        onCreateTapMove(
          'FrmEA131',
          replaceLocale('근태신청 작성'),
          'W0004',
          'W0068',
        );
      }

      tabPanel.getActiveTab().getController().onSet_EA_EXE_ID(record);
    } catch (e) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('서비스 준비중..'),
      );
    }
  },

  onRenderer_EA_TITLE: function (value, meta, record, rowIndex) {
    var me = this;

    if (record.get('NOT_VIEW_ANSWER_CNT') > 0) {
      value =
        value +
        ' <i class="far fa-check-square"></i> (' +
        record.get('NOT_VIEW_ANSWER_CNT') +
        ')';
    }

    if (record.get('UNREAD_SYSTEM_CNT') > 0) {
      value =
        value +
        ' <i class="far fa-comment-dots fa-flip-horizontal"></i> (' +
        record.get('UNREAD_SYSTEM_CNT') +
        ')';
    }

    if (record.get('APP_FLAG') == '9') {
      value =
        '<i class="far fa-file-alt fa-lg" style="color: #0e97cd;"></i> ' +
        value;
    } else {
      if (
        record.get('MULDEC_FLAG').trim() == '2' ||
        record.get('MULDEC_FLAG').trim() == '3'
      ) {
        value =
          '<i class="far fa-file-alt fa-lg" style="color: #3ec729;"></i> ' +
          value;
      } else {
        value = '<i class="far fa-file-alt fa-lg"></i> ' + value;
      }
    }

    // if (record.get('KEPP_FLAG') == '1') {
    // 	value = '<i class="far fa-bookmark fa-lg"></i> ' + value;
    // }

    return value;
  },

  onNewFolder: function () {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddKeep');
    win.on('close', function () {
      me.onComboLoadKeep();
    });
    win.show();
  },

  onComboLoadKeep: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_KEEP');
    if (store) {
      store.reload();
    }
  },

  onSelect_KEEP: function (field) {
    var me = this;

    var grid = field.up('grid');
    var selectedRecords = grid.getSelection();
    var length = selectedRecords.length;

    if (length == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_SELECT_COUNT_GRID),
      );
      field.setValue(null);
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('해당 보관함으로 이동할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          let items = [];
          Ext.Array.each(selectedRecords, function (rec) {
            var record = {
              EA_EXE_ID: rec.get('EA_EXE_ID'),
              EABUS_NO: rec.get('EABUS_NO'),
              USERID: gUserId,
              KEEP_CODE: field.getValue(),
              IRU: 'I',
            };

            items.push(record);
          });

          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url + '/com/common/jvStoreFunction_SET_KEEP_IUD',
            params: {
              itemsMove: Ext.encode(items), // 메인기안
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

              showToast(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_REG));
              field.setValue(null);
              me.onFullReload();
            },
          });
        }
      },
    });
  },

  // ========== TODO 추가 ==========
  // ========== 매일 자동 리셋 체크 ==========
  checkAndResetDailyTodo: function () {
    var me = this;
    var today = Ext.Date.format(getServerDateSync(), 'Ymd');
    var lastDate = localStorage.getItem('iPlusERP_TODO_LAST_DATE');

    // 날짜가 변경되었으면 전날 데이터 아카이브 후 리셋
    if (lastDate && lastDate !== today) {
      me.archivePreviousDayTodos();
      me.resetDailyTodo();

      // 전날 완료/미완료 통계 알림
      me.showDailySummary(lastDate);
    }

    // 오늘 날짜 저장
    localStorage.setItem('iPlusERP_TODO_LAST_DATE', today);
  },

  // ========== 전날 TODO 아카이브 ==========
  archivePreviousDayTodos: function () {
    var savedData = localStorage.getItem('iPlusERP_TODO');
    if (!savedData) return;

    try {
      var todos = JSON.parse(savedData);
      var lastDate = localStorage.getItem('iPlusERP_TODO_LAST_DATE');

      // 히스토리 데이터 구조: { 'YYYYMMDD': { todos: [], completed: 5, total: 10 } }
      var history = JSON.parse(
        localStorage.getItem('iPlusERP_TODO_HISTORY') || '{}',
      );

      var completedCount = 0;
      var totalCount = todos.length;

      todos.forEach(function (todo) {
        if (todo.COMPLETED) completedCount++;
      });

      history[lastDate] = {
        date: lastDate,
        todos: todos,
        completed: completedCount,
        total: totalCount,
        completionRate:
          totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
      };

      // 최근 30일치만 보관
      var historyKeys = Object.keys(history).sort().reverse();
      if (historyKeys.length > 30) {
        historyKeys.slice(30).forEach(function (key) {
          delete history[key];
        });
      }

      localStorage.setItem('iPlusERP_TODO_HISTORY', JSON.stringify(history));
    } catch (e) {
      console.error('아카이브 실패:', e);
    }
  },

  // ========== 매일 리셋 ==========
  resetDailyTodo: function () {
    localStorage.setItem('iPlusERP_TODO', '[]');

    var store = this.getViewModel().getStore('todoStore');
    if (store) {
      store.removeAll();
    }
  },

  // ========== 전날 요약 알림 ==========
  showDailySummary: function (lastDate) {
    var history = JSON.parse(
      localStorage.getItem('iPlusERP_TODO_HISTORY') || '{}',
    );
    var summary = history[lastDate];

    if (!summary || summary.total === 0) return;

    var formattedDate =
      lastDate.substring(0, 4) +
      '-' +
      lastDate.substring(4, 6) +
      '-' +
      lastDate.substring(6, 8);

    var message =
      '<div style="padding:10px;">' +
      '<h3 style="margin-top:0;">📊 ' +
      formattedDate +
      ' 할일 요약</h3>' +
      '<p>✅ 완료: <b>' +
      summary.completed +
      '</b>개</p>' +
      '<p>⏸️ 미완료: <b>' +
      (summary.total - summary.completed) +
      '</b>개</p>' +
      '<p>📈 완료율: <b>' +
      summary.completionRate +
      '%</b></p>' +
      '</div>';

    Ext.Msg.show({
      title: replaceLocale('어제의 할일'),
      message: message,
      buttons: Ext.Msg.OK,
      icon: Ext.Msg.INFO,
      fn: function (btn) {
        if (btn === 'ok') {
          // 히스토리 보기 버튼 클릭 시
          // me.showTodoHistory();
        }
      },
    });
  },

  // ========== TODO 추가 (빠른 입력) ==========
  onAddTodo: function () {
    var me = this;

    Ext.Msg.prompt(
      replaceLocale('✅ 오늘의 할일 추가'),
      replaceLocale('할일 내용을 입력하세요:'),
      function (btn, text) {
        if (btn === 'ok' && text && text.trim() !== '') {
          // 간단한 할일은 바로 추가
          me.saveTodo(null, {
            TODO_TYPE: 'TODO',
            TODO_CONTENT: text.trim(),
            PRIORITY: 'MEDIUM',
            ASSIGNEE: gBaseName || '나',
            DUE_DATE: Ext.Date.format(getServerDateSync(), 'Ymd'),
            MEMO: '',
          });
        }
      },
    );
  },

  // ========== 메모 추가 (빠른 입력) ==========
  onAddMemo: function () {
    var me = this;

    Ext.Msg.prompt(
      replaceLocale('📝 오늘의 메모 추가'),
      replaceLocale('메모 내용을 입력하세요:'),
      function (btn, text) {
        if (btn === 'ok' && text && text.trim() !== '') {
          me.saveTodo(null, {
            TODO_TYPE: 'MEMO',
            TODO_CONTENT: text.trim(),
            PRIORITY: 'LOW',
            ASSIGNEE: gBaseName || '나',
            DUE_DATE: Ext.Date.format(getServerDateSync(), 'Ymd'),
            MEMO: text.trim(),
          });
        }
      },
      this,
      true, // multiline
    );
  },

  // ========== TODO/메모 상세 입력 윈도우 ==========
  showTodoDetailWindow: function (record, content, type) {
    var me = this;
    var isEdit = record !== null;
    var todoType = type || (record ? record.get('TODO_TYPE') : 'TODO');
    var today = Ext.Date.format(getServerDateSync(), 'Ymd');

    var win = Ext.create('Ext.window.Window', {
      title: isEdit ? replaceLocale('할일 수정') : replaceLocale('할일 추가'),
      width: 500,
      height: 450,
      modal: true,
      layout: 'fit',
      items: [
        {
          xtype: 'form',
          reference: 'todoForm',
          padding: 10,
          bodyPadding: 10,
          defaults: {
            anchor: '100%',
            labelWidth: 80,
          },
          items: [
            {
              xtype: 'displayfield',
              value:
                '<div style="background:#E3F2FD;padding:8px;border-radius:4px;margin-bottom:10px;">' +
                '<i class="fas fa-info-circle"></i> 오늘의 할일은 자정에 자동으로 리셋됩니다.</div>',
            },
            {
              xtype: 'combobox',
              fieldLabel: replaceLocale('구분'),
              name: 'TODO_TYPE',
              value: todoType,
              editable: false,
              store: [
                ['TODO', '✅ 할일'],
                ['MEMO', '📝 메모'],
              ],
            },
            {
              xtype: 'textfield',
              fieldLabel: replaceLocale('내용'),
              name: 'TODO_CONTENT',
              value: content || (record ? record.get('TODO_CONTENT') : ''),
              allowBlank: false,
              emptyText: '오늘 할 일을 입력하세요...',
            },
            {
              xtype: 'combobox',
              fieldLabel: replaceLocale('우선순위'),
              name: 'PRIORITY',
              value: record ? record.get('PRIORITY') : 'MEDIUM',
              editable: false,
              store: [
                ['HIGH', '🔴 높음'],
                ['MEDIUM', '🟡 보통'],
                ['LOW', '🟢 낮음'],
              ],
            },
            {
              xtype: 'textfield',
              fieldLabel: replaceLocale('담당자'),
              name: 'ASSIGNEE',
              value: record ? record.get('ASSIGNEE') : gBaseName || '나',
            },
            {
              xtype: 'displayfield',
              fieldLabel: replaceLocale('마감일'),
              value:
                '<span style="color:#F44336;font-weight:bold;">오늘 (' +
                today.substring(0, 4) +
                '-' +
                today.substring(4, 6) +
                '-' +
                today.substring(6, 8) +
                ')</span>',
            },
            {
              xtype: 'textareafield',
              fieldLabel: replaceLocale('메모'),
              name: 'MEMO',
              value: record ? record.get('MEMO') : '',
              height: 120,
              emptyText: '추가 메모를 입력하세요...',
            },
          ],
        },
      ],
      buttons: [
        {
          text: replaceLocale('저장'),
          handler: function () {
            var form = win.down('form').getForm();
            if (form.isValid()) {
              var values = form.getValues();
              values.DUE_DATE = today; // 항상 오늘 날짜
              me.saveTodo(record, values);
              win.close();
            }
          },
        },
        {
          text: replaceLocale('닫기'),
          ui: 'btnCls_other5',
          handler: function () {
            win.close();
          },
        },
      ],
    });

    win.show();
  },

  // ========== TODO 저장 (수정됨) ==========
  saveTodo: function (record, values) {
    var me = this;
    var store = me.getViewModel().getStore('todoStore');

    if (!store) {
      console.error('todoStore를 찾을 수 없습니다.');
      return;
    }

    // 항상 오늘 날짜로 설정
    var today = Ext.Date.format(getServerDateSync(), 'Ymd');
    values.DUE_DATE = today;

    if (record) {
      // 수정 - 기존 레코드 업데이트
      //      console.log('TODO 수정:', record.get('TODO_ID'));
      record.set(values);
    } else {
      // 신규 추가
      var newId = me.generateTodoId();
      values.TODO_ID = newId;
      values.REG_DATE = today;
      values.COMPLETED = false;
      values.SORT_ORDER = store.getCount();

      //      console.log('새 TODO 추가:', newId);

      // 중요: add 메서드 사용 (insert가 아님)
      var newRecord = store.add(values)[0];

      // phantom 플래그 제거
      if (newRecord) {
        newRecord.phantom = false;
        newRecord.commit();
      }
    }

    // localStorage에 저장
    me.saveTodoToLocalStorage(store.getData().items);

    showToast(replaceLocale(TITLE_INFO), replaceLocale('저장되었습니다.'));
  },

  // ========== localStorage에 저장 (수정됨) ==========
  saveTodoToLocalStorage: function (todos) {
    var todoData = [];

    // Record 객체를 순수 데이터 객체로 변환
    Ext.each(todos, function (record) {
      var data = record.data ? record.data : record;

      // 필요한 필드만 추출
      var todoItem = {
        TODO_ID: data.TODO_ID,
        TODO_TYPE: data.TODO_TYPE,
        TODO_CONTENT: data.TODO_CONTENT,
        PRIORITY: data.PRIORITY,
        COMPLETED: data.COMPLETED || false,
        ASSIGNEE: data.ASSIGNEE,
        DUE_DATE: data.DUE_DATE,
        REG_DATE: data.REG_DATE,
        COMPLETED_DATE: data.COMPLETED_DATE || '',
        MEMO: data.MEMO || '',
        SORT_ORDER: data.SORT_ORDER || 0,
      };

      todoData.push(todoItem);
    });

    localStorage.setItem('iPlusERP_TODO', JSON.stringify(todoData));
    // console.log('localStorage에 저장됨:', todoData.length + '개');
  },

  // ========== TODO ID 생성 (수정됨) ==========
  generateTodoId: function () {
    // 더 안전한 고유 ID 생성
    var timestamp = getServerDateSync().getTime();
    var random = Math.random().toString(36).substr(2, 9);
    var userId = gUserId || 'user';

    return 'TODO_' + userId + '_' + timestamp + '_' + random;
  },

  // ========== 체크박스 변경 ==========
  onTodoCheckChange: function (checkcolumn, rowIndex, checked, record) {
    var me = this;
    record.set('COMPLETED', checked);

    if (checked) {
      record.set('COMPLETED_DATE', Ext.Date.format(getServerDateSync(), 'Ymd'));
    } else {
      record.set('COMPLETED_DATE', '');
    }

    // localStorage에 저장
    me.saveTodoToLocalStorage(
      me.getViewModel().getStore('todoStore').getData().items,
    );

    showToast(
      replaceLocale(TITLE_INFO),
      checked
        ? replaceLocale('완료 처리되었습니다.')
        : replaceLocale('완료 취소되었습니다.'),
    );
  },

  // ========== 드래그 앤 드롭 ==========
  onTodoDrop: function (node, data, overModel, dropPosition) {
    var me = this;
    var store = me.getViewModel().getStore('todoStore');

    // 순서 재정렬
    store.each(function (record, index) {
      record.set('SORT_ORDER', index);
    });

    // localStorage에 저장
    me.saveTodoToLocalStorage(store.getData().items);

    showToast(
      replaceLocale(TITLE_INFO),
      replaceLocale('순서가 변경되었습니다.'),
    );
  },

  // ========== 수정 ==========
  onEditTodo: function (grid, rowIndex, colIndex) {
    var record = grid.getStore().getAt(rowIndex);
    this.showTodoDetailWindow(record, null, null);
  },

  // ========== 메모 편집 ==========
  onEditMemo: function (grid, rowIndex, colIndex) {
    var me = this;
    var record = grid.getStore().getAt(rowIndex);

    Ext.Msg.prompt(
      replaceLocale('메모 편집'),
      replaceLocale('메모 내용:'),
      function (btn, text) {
        if (btn === 'ok') {
          record.set('MEMO', text || '');
          me.saveTodoToLocalStorage(grid.getStore().getData().items);
        }
      },
      this,
      true, // multiline
      record.get('MEMO'),
    );
  },

  // ========== 삭제 ==========
  onDeleteTodo: function (grid, rowIndex, colIndex) {
    var me = this;
    var record = grid.getStore().getAt(rowIndex);

    Ext.Msg.confirm(
      replaceLocale('삭제 확인'),
      replaceLocale('정말 삭제하시겠습니까?'),
      function (btn) {
        if (btn === 'yes') {
          grid.getStore().remove(record);
          me.saveTodoToLocalStorage(grid.getStore().getData().items);

          showToast(
            replaceLocale(TITLE_INFO),
            replaceLocale('삭제되었습니다.'),
          );
        }
      },
    );
  },

  // ========== 선택 삭제 ==========
  onDeleteSelected: function (btn) {
    var me = this;
    var grid = me.lookup('todoGrid');
    var selection = grid.getSelection();

    if (selection.length === 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('삭제할 항목을 선택하세요.'),
      );
      return;
    }

    Ext.Msg.confirm(
      replaceLocale('삭제 확인'),
      selection.length + replaceLocale('개 항목을 삭제하시겠습니까?'),
      function (btn) {
        if (btn === 'yes') {
          grid.getStore().remove(selection);
          me.saveTodoToLocalStorage(grid.getStore().getData().items);

          showToast(
            replaceLocale(TITLE_INFO),
            replaceLocale('삭제되었습니다.'),
          );
        }
      },
    );
  },

  // ========== 완료 항목 토글 ==========
  onToggleCompleted: function (checkbox, checked) {
    var store = this.getViewModel().getStore('todoStore');

    store.clearFilter();

    if (checked) {
      store.filterBy(function (record) {
        return !record.get('COMPLETED');
      });
    }
  },

  // ========== 더블클릭 ==========
  onTodoItemDblClick: function (grid, record) {
    this.showTodoDetailWindow(record, null, null);
  },

  // ========== 날짜 파싱 ==========
  parseDate: function (dateStr) {
    if (!dateStr || dateStr.trim() === '') return null;

    var year = dateStr.substring(0, 4);
    var month = dateStr.substring(4, 6);
    var day = dateStr.substring(6, 8);

    return new Date(year, month - 1, day);
  },

  // ========== localStorage에 저장 ==========
  // saveTodoToLocalStorage: function (todos) {
  //   var todoData = [];
  //   Ext.each(todos, function (record) {
  //     todoData.push(record.data);
  //   });

  //   localStorage.setItem('iPlusERP_TODO', JSON.stringify(todoData));
  // },

  // ========== 히스토리 보기 ==========
  onShowHistory: function () {
    var me = this;
    var history = JSON.parse(
      localStorage.getItem('iPlusERP_TODO_HISTORY') || '{}',
    );
    var historyKeys = Object.keys(history).sort().reverse();

    if (historyKeys.length === 0) {
      Ext.Msg.alert(replaceLocale('알림'), '히스토리가 없습니다.');
      return;
    }

    var historyStore = Ext.create('Ext.data.Store', {
      fields: ['date', 'completed', 'total', 'completionRate'],
      data: historyKeys.map(function (key) {
        return history[key];
      }),
    });

    var win = Ext.create('Ext.window.Window', {
      title: '📊 할일 히스토리 (최근 30일)',
      width: 600,
      height: 400,
      modal: true,
      layout: 'fit',
      items: [
        {
          xtype: 'grid',
          store: historyStore,
          columns: [
            {
              text: '날짜',
              dataIndex: 'date',
              align: 'center',
              width: 120,
              renderer: function (value) {
                return (
                  value.substring(0, 4) +
                  '-' +
                  value.substring(4, 6) +
                  '-' +
                  value.substring(6, 8)
                );
              },
            },
            {
              text: '전체',
              dataIndex: 'total',
              width: 80,
              align: 'center',
            },
            {
              text: '완료',
              dataIndex: 'completed',
              width: 80,
              align: 'center',
              renderer: function (value) {
                return '<span style="color:#4CAF50;">✅ ' + value + '</span>';
              },
            },
            {
              text: '미완료',
              width: 80,
              align: 'center',
              renderer: function (value, meta, record) {
                var uncompleted = record.get('total') - record.get('completed');
                return (
                  '<span style="color:#F44336;">⏸️ ' + uncompleted + '</span>'
                );
              },
            },
            {
              text: '완료율',
              dataIndex: 'completionRate',
              flex: 1,
              align: 'center',
              renderer: function (value) {
                var color =
                  value >= 80 ? '#4CAF50' : value >= 50 ? '#FF9800' : '#F44336';
                return (
                  '<div style="background:' +
                  color +
                  ';color:white;padding:4px;border-radius:4px;font-weight:bold;">' +
                  value +
                  '%</div>'
                );
              },
            },
          ],
          listeners: {
            itemdblclick: function (grid, record) {
              me.showHistoryDetail(record.get('date'));
            },
          },
        },
      ],
      buttons: [
        {
          text: '닫기',
          handler: function () {
            win.close();
          },
        },
      ],
    });

    win.show();
  },

  // ========== 히스토리 상세 보기 ==========
  showHistoryDetail: function (date) {
    var history = JSON.parse(
      localStorage.getItem('iPlusERP_TODO_HISTORY') || '{}',
    );
    var dayHistory = history[date];

    if (!dayHistory) return;

    var formattedDate =
      date.substring(0, 4) +
      '-' +
      date.substring(4, 6) +
      '-' +
      date.substring(6, 8);

    var detailStore = Ext.create('Ext.data.Store', {
      fields: ['TODO_TYPE', 'TODO_CONTENT', 'COMPLETED', 'PRIORITY'],
      data: dayHistory.todos,
    });

    var win = Ext.create('Ext.window.Window', {
      title: '📅 ' + formattedDate + ' 상세',
      width: 700,
      height: 500,
      modal: true,
      layout: 'fit',
      items: [
        {
          xtype: 'grid',
          store: detailStore,
          columns: [
            {
              text: '완료',
              dataIndex: 'COMPLETED',
              width: 60,
              align: 'center',
              renderer: function (value) {
                return value ? '✅' : '⏸️';
              },
            },
            {
              text: '구분',
              dataIndex: 'TODO_TYPE',
              width: 80,
              align: 'center',
              renderer: function (value) {
                return value === 'MEMO' ? '📝 메모' : '✅ 할일';
              },
            },
            {
              text: '우선순위',
              dataIndex: 'PRIORITY',
              width: 80,
              align: 'center',
              renderer: function (value, meta, record) {
                if (value === 'HIGH') {
                  meta.tdStyle = 'background-color:#F44336;color:#fff;';
                  return '높음';
                }
                if (value === 'LOW') {
                  meta.tdStyle = 'background-color:#4CAF50;color:#fff;';
                  return '낮음';
                }
                if (value === 'MEDIUM') {
                  meta.tdStyle = 'background-color:#FF9800;color:#fff;';
                  return '보통';
                }
                // if (value === 'HIGH') return '🔴 높음';
                // if (value === 'LOW') return '🟢 낮음';
                // return '🟡 보통';
              },
            },
            {
              text: '내용',
              dataIndex: 'TODO_CONTENT',
              flex: 1,
            },
          ],
        },
      ],
      buttons: [
        {
          text: '닫기',
          handler: function () {
            win.close();
          },
        },
      ],
    });

    win.show();
  },
});
