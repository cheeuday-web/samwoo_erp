var tokenDelimiter = ':';

Ext.define('iPlusERP.controller.Root', {
  extend: 'Ext.app.Controller',
  alias: 'controller.root',
  requires: ['Ext.window.MessageBox', 'Ext.util.History'],
  config: {
    refs: {
      contentPanel: 'ContentPanel',
      navigationTree: 'Tree',
      moduleButton: 'Tree3',
    },
    control: {
      // tree에 프로그램명이 click됬을 경우
      Tree: {
        celldblclick: 'onTreeDoublClick', // 두번
        // cellclick: 'onTreeDoublClick' // 한번
      },
      ContentPanel: {
        tabchange: 'onTabChange',
        beforetabchange: 'onbeforetabchange',
        afterrender: 'onAfterRender',
      },
    },
  },

  routes: {
    '*': {
      // before: 'onBeforeChange',
      // action: 'onRouteChange'
    },
  },

  onBeforeChange: function (action) {
    Ext.Ajax.request({
      url:
        Ext.manifest.api_url + '/com/common/jvStoreFunction_getServletSession',
      params: {
        USR_ID: gUserId,
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);
        if (obj[0].GET_SESSION != 'true') {
          Ext.MessageBox.show({
            title: replaceLocale('세션만료'),
            msg: replaceLocale('세션이 만료 되어 로그인화면으로 이동 합니다.'),
            buttons: Ext.MessageBox.YES,
            scope: this,
            fn: function () {
              window.sessionStorage.removeItem('loginFlagUser');
              if (gMolCls == 'AS') {
                window.location.replace('aslogin');
              } else {
                window.location.replace('login');
              }
            },
          });
        }
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '세션정보를 가져오는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
          ),
        );
        window.sessionStorage.removeItem('loginFlagUser');
        if (gMolCls == 'AS') {
          window.location.replace('aslogin');
        } else {
          window.location.replace('login');
        }
      },
    });
  },

  onbeforetabchange: function (tabPanel, tab, oldCard, eOpts) {
    var tabs = [],
      ownerCt = tabPanel.ownerCt,
      oldToken,
      newToken;

    if (tab.FORM_ID == 'WGW101' || tab.FORM_ID == 'FrmBP201') {
      ownerCt.down('EastPanel').expand();
    } else {
      ownerCt.down('EastPanel').collapse();
    }
  },

  onTabChange: function (tabPanel, tab) {
    var me = this;

    var tabs = [],
      ownerCt = tabPanel.ownerCt,
      oldToken,
      newToken;

    tabs.push(tab.id);
    tabs.push(tabPanel.id);

    while (ownerCt && ownerCt.is('tabpanel')) {
      tabs.push(ownerCt.id);
      ownerCt = ownerCt.ownerCt;
    }

    newToken = tabs.reverse().join(tokenDelimiter);

    oldToken = Ext.History.getToken();

    if (oldToken === null || oldToken.search(newToken) === -1) {
      Ext.History.add(newToken);
    }

    var tree = ownerCt.down('treepanel');
    var node = tree.getSelectionModel().getSelection()[0];
    var store = tree.getStore();

    if (node) {
      if (!tab.MOCODE) {
        if (!node.parentNode) {
          return;
        }
        tab.MOCODE = node.parentNode.get('id');
        tab.MYCODE = node.get('id');
      }
      this.onSelectNode(tree, store, tab, newToken);
    } else {
      tree.getSelectionModel().select(0);
      this.onSelectNode(tree, store, tab, newToken);
    }

    document.title = document.title.split(' - ')[0] + ' - ' + tab.title; // 브라우져 상단에 프로그램명을 보여줌
  },

  onSelectNode: function (tree, store, tab, newToken) {
    var parentNode = store.findRecord('id', tab.MOCODE);
    if (parentNode) {
      parentNode.expand(false, function (aoChildren) {
        var record = store.findRecord(
          'viewType',
          newToken.replace('ContentPanel:', '').split('-')[0],
        );
        if (record) {
          tree.getSelectionModel().select(record);
          document.title =
            document.title.split(' - ')[0] + ' - ' + record.get('text'); // 브라우져 상단에 프로그램명을 보여줌

          openFormLog(record, '01', '1'); // 화면 접근 로그

          // window.dataLayer = window.dataLayer || [];
          // function gtag(){dataLayer.push(arguments);}
          // gtag('js', new Date());

          // gtag('config', 'UA-180648707-1');
        }
      });
    } else {
      if (!tab.MODULE_CH_FLAG) {
        this.onOpenModule(tree, store, tab, newToken);
      } else {
        tab.MODULE_CH_FLAG = false;
      }
    }
  },

  onOpenModule: function (tree, store, tab, newToken) {
    if (
      tab.MOCODE == '00000' ||
      (tab.MOCODE && tab.MOCODE.substring(0, 1) == 'R0001')
    ) {
      gMocode = 'ROOT';

      store = Ext.create('Ext.data.TreeStore', {
        autoLoad: false,
        autoSync: false,
        root: {
          id: gMocode,
          text: replaceLocale('즐겨찾기'),
          expanded: true,
        },
        proxy: {
          type: 'ajax',
          api: {
            create:
              Ext.manifest.api_url +
              '/com/common/window/jvFrmSY102_Window_IUD2',
            read:
              Ext.manifest.api_url +
              '/com/navigation/tree2?USERID=' +
              gUserId +
              '&MOCODE=' +
              gMocode +
              '&FACTORY_CODE=' +
              gFactoryCode +
              '&LANG_CD=' +
              window.localStorage.getItem('lang'),
            update:
              Ext.manifest.api_url +
              '/com/common/window/jvFrmSY102_Window_IUD2',
            destroy:
              Ext.manifest.api_url +
              '/com/common/window/jvFrmSY102_Window_IUD2',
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
    } else {
      if (!tab.MOCODE) {
        return;
      }

      gMocode = tab.MOCODE.substring(0, 1) + '0000';

      let btnText;
      if (gMocode == 'W0000') {
        btnText = '그룹웨어';
      } else if (gMocode == 'D0000') {
        btnText = '구매관리';
      } else if (gMocode == 'A0000') {
        btnText = '기준정보';
      } else if (gMocode == 'B0000') {
        btnText = '영업관리';
      } else if (gMocode == 'C0000') {
        btnText = '생산관리';
      } else if (gMocode == 'M0000') {
        btnText = '경영관리';
      } else if (gMocode == 'E0000') {
        btnText = '인사급여';
      } else if (gMocode == 'F0000') {
        btnText = '품질관리';
      }

      store = Ext.create('Ext.data.TreeStore', {
        autoLoad: false,
        autoSync: false,
        root: {
          id: gMocode,
          text: replaceLocale(btnText),
          expanded: true,
        },
        proxy: {
          type: 'ajax',
          api: {
            create:
              Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD',
            read:
              Ext.manifest.api_url +
              '/com/navigation/tree?USERID=' +
              gUserId +
              '&MOCODE=' +
              gMocode +
              '&LANG_CD=' +
              window.localStorage.getItem('lang'),
            update:
              Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD',
            destroy:
              Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD',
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
    }

    var tree = Ext.ComponentQuery.query('Tree')[0];
    tree.setStore(null);
    tree.setStore(store);

    let btn;
    if (tab.MOCODE.substring(0, 1) == '0') {
      btn = Ext.ComponentQuery.query('groupbutton')[8];
    } else if (tab.MOCODE.substring(0, 1) == 'W') {
      btn = Ext.ComponentQuery.query('groupbutton')[0];
    } else if (tab.MOCODE.substring(0, 1) == 'A') {
      btn = Ext.ComponentQuery.query('groupbutton')[6];
    } else if (tab.MOCODE.substring(0, 1) == 'D') {
      btn = Ext.ComponentQuery.query('groupbutton')[2];
    } else if (tab.MOCODE.substring(0, 1) == 'B') {
      btn = Ext.ComponentQuery.query('groupbutton')[1];
    } else if (tab.MOCODE.substring(0, 1) == 'C') {
      btn = Ext.ComponentQuery.query('groupbutton')[3];
    } else if (tab.MOCODE.substring(0, 1) == 'M') {
      btn = Ext.ComponentQuery.query('groupbutton')[7];
    } else if (tab.MOCODE.substring(0, 1) == 'F') {
      btn = Ext.ComponentQuery.query('groupbutton')[4];
    } else if (tab.MOCODE.substring(0, 1) == 'E') {
      btn = Ext.ComponentQuery.query('groupbutton')[5];
    }

    try {
      btn.setPressed(true);
    } catch (error) {
    } finally {
      Ext.defer(function () {
        var parentNode = store.findRecord('id', tab.MOCODE);
        if (parentNode) {
          parentNode.expand(false, function (aoChildren) {
            var record = store.findRecord(
              'viewType',
              newToken.replace('ContentPanel:', '').split('-')[0],
            );
            if (record) {
              tree.getSelectionModel().select(record);
              document.title =
                document.title.split(' - ')[0] + ' - ' + record.get('text'); // 브라우져 상단에 프로그램명을 보여줌

              openFormLog(record, '01', '1'); // 화면 접근 로그
            }
          });
        }
      }, 200);
    }
  },

  onAfterRender: function () {
    Ext.History.on('change', function (token) {
      var parts, tabPanel, length, i;

      if (token) {
        parts = token.split(tokenDelimiter);
        length = parts.length;

        // setActiveTab in all nested tabs
        for (i = 0; i < length - 1; i++) {
          Ext.suspendLayouts(false);
          Ext.getCmp(parts[i]).setActiveTab(Ext.getCmp(parts[i + 1]));
          Ext.resumeLayouts(true);
        }
      }
    });

    // This is the initial default state.  Necessary if you navigate starting from the
    // page without any existing history token params and go back to the start state.
    // var activeTab1 = Ext.getCmp('main-tabs').getActiveTab(),
    // activeTab2 = activeTab1.getActiveTab();

    // onTabChange(activeTab1, activeTab2);
  },

  onTreeDoublClick: function (
    obj,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts,
  ) {
    var id = record.get('viewType');
    var leaf = record.get('leaf');
    var title = record.get('text');
    var title_ko = record.get('text_ko');
    var checkmenu = record.get('WRITE_S');

    if (leaf == '0') {
      return;
    } // 폴더를 클릭했을 경우는 메뉴를 띄우지 않고 빠져나감
    if (checkmenu == '0') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('해당 프로그램에 권한이 없습니다.') +
          '<br>' +
          replaceLocale('권한이 필요한 경우 관리팀에게 문의하세요.'),
      );
      return;
    }

    if (record.get('MENU_GUBUN') == '02') {
      // 게시판 목록
      onCreateTap3(record, title);
      var tabPanel = Ext.getCmp('ContentPanel');
      tabPanel
        .getActiveTab()
        .down('#cp_Depth')
        .setHtml(
          '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>게시판</li><li>' +
            replaceLocale(title) +
            '</li></ul>',
        );
      tabPanel.getActiveTab().getController().rRecord = record;
      tabPanel.getActiveTab().getController().onView();
    } else {
      this.onMenuxTypeShow(id, title, title_ko, record);
    }
  },

  onCallTreeDoublClick: function (record) {
    var id = record.get('viewType');
    var leaf = record.get('leaf');
    var title = record.get('text');
    var title_ko = record.get('text_ko');
    var checkmenu = record.get('WRITE_S');

    if (leaf == '0') {
      return;
    } // 폴더를 클릭했을 경우는 메뉴를 띄우지 않고 빠져나감
    if (checkmenu == '0') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('해당 프로그램에 권한이 없습니다.'),
      );
      return;
    }

    if (record.get('MENU_GUBUN') == '02') {
      // 게시판 목록
      onCreateTap3(id + '/' + record.get('id'), title);
      var tabPanel = Ext.getCmp('ContentPanel');
      tabPanel
        .getActiveTab()
        .down('#cp_Depth')
        .setHtml(
          '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>게시판</li><li>' +
            replaceLocale(title) +
            '</li></ul>',
        );
      // tabPanel.getActiveTab().getController().onLoad_Form(record.get('SYS_ID'), record.get('VD_CD'));
    } else {
      this.onMenuxTypeShow(id, title, title_ko, record);
    }
  },

  onMenuxTypeShow: function (tId, tTitle, title_ko, record) {
    var xType = tId.replace('wg', 'xt'); // id가 widget일 겨우 xttype을 변경

    var tabPanel = this.getContentPanel();

    if (!tabPanel) {
      // 그럴일은 없지만 contentPanel에 없을 경우 에러방지를 위해
      return;
    }

    var nViewExist = false;

    // 이전에 띄운 화면이면 이전화면 활성화
    tabPanel.items.each(function (c) {
      if (
        c.MOCODE == record.get('MOCODE') &&
        c.MYCODE == record.get('MYCODE')
      ) {
        tabPanel.setActiveTab(c.id);
        nViewExist = true;
      }
      // if (c.FORM_ID == xType) {
      // 	tabPanel.setActiveTab(c.id);
      // 	nViewExist = true;
      // }
    });

    if (nViewExist == true) {
      // 이전에 실행view이면 빠져나감
      document.title = document.title.split(' - ')[0] + ' - ' + tTitle;
      return;
    }

    // 에러를 처리하자
    var tree = this.getNavigationTree();
    var sm = tree.getSelectionModel().getSelection()[0];
    try {
      xType = Ext.create({
        title: replaceLocale(tTitle),
        title_ko: title_ko,
        xtype: xType,
        FORM_ID: xType,
        MOCODE: sm.get('MOCODE'),
        MYCODE: sm.get('id'),
        MODULE_CH_FLAG: record.get('MENU_GUBUN') == '03' ? true : false,
        listeners: {
          beforerender: function (tab) {
            try {
              Ext.Ajax.request({
                method: 'GET',
                url:
                  Ext.manifest.api_url +
                  '/com/common/jvStoreFunction_GET_NEW_DATE',
                success: function (response) {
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

                  gServerDate = new Date(obj.NEW_DATE);
                },
              });
            } catch (e) {
              console.log(e);
              return;
            }
          },
          close: function (tab) {
            const localTabsV1 = window.localStorage.getItem(
              gUserId + 'localTabsV1',
            );

            let arrays2;
            if (localTabsV1) {
              //로컬스토리지
              arrays2 = JSON.parse(localTabsV1);
            }

            arrays2.splice(
              arrays2.findIndex(
                (x) =>
                  x ===
                  tab.FORM_ID +
                    '//' +
                    tab.title_ko +
                    '//' +
                    tab.MOCODE +
                    '//' +
                    tab.MYCODE,
              ),
              1,
            );
            window.localStorage.setItem(
              gUserId + 'localTabsV1',
              JSON.stringify(arrays2),
            );

            gJumpFlag = false; // 상세보기 플래그 초기화
          },
        },
      });
    } catch (e) {
      sm.set('iconCls', 'x-fa fa-wrench');
      sm.set('cls', 'tree_rowCls');
      //			Ext.Msg.alert('알림', '서비스 점검중...');
      return;
    }

    Ext.suspendLayouts(false);
    tabPanel.add(xType).show(); // 호출한 view를 tabPanel에 추가
    tabPanel.setActiveTab(xType); // 추가된 panel의 활성화처리 ==> 하지않으면 tab만 추가되고 이전 tab 앞으로 나오지 않음
    Ext.resumeLayouts(true);
    //		document.title = document.title.split(' - ')[0] + ' - ' + tTitle; // 브라우져 상단에 프로그램명을 보여줌

    // openFormLog(sm, '01', '1'); // 화면 접근 로그

    this.onSave_LocalStorageTab(xType);
  },

  onSave_LocalStorageTab: function (xType) {
    let arrays;
    const localTabsV1 = window.localStorage.getItem(gUserId + 'localTabsV1');

    if (localTabsV1) {
      //로컬스토리지
      arrays = JSON.parse(localTabsV1);
      if (
        arrays.indexOf(
          xType.FORM_ID +
            '//' +
            xType.title_ko +
            '//' +
            xType.MOCODE +
            '//' +
            xType.MYCODE,
        ) == -1
      ) {
        arrays.push(
          xType.FORM_ID +
            '//' +
            xType.title_ko +
            '//' +
            xType.MOCODE +
            '//' +
            xType.MYCODE,
        );
      }
    } else {
      arrays = [];
      arrays.push(
        xType.FORM_ID +
          '//' +
          xType.title_ko +
          '//' +
          xType.MOCODE +
          '//' +
          xType.MYCODE,
      );
    }

    window.localStorage.setItem(
      gUserId + 'localTabsV1',
      JSON.stringify(arrays),
    );
  },

  init: function () {
    Ext.History.init();
  },
});
